import { NextResponse } from "next/server";
import Groq from "groq-sdk";

export const runtime = "nodejs";

if (!process.env.GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY is not set in environment variables");
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


const MAX_RESUME_CHARS = 8000; 
const MAX_JD_CHARS = 5000;
const MAX_FILE_SIZE_MB = 5;
const ALLOWED_FILE_TYPE = "application/pdf";

function isValidResult(result: unknown): result is {
  improvedResume: string;
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  changes: string[];
} {
  if (typeof result !== "object" || result === null) return false;
  const r = result as Record<string, unknown>;
  return (
    typeof r.improvedResume === "string" &&
    typeof r.atsScore === "number" &&
    r.atsScore >= 0 &&
    r.atsScore <= 100 &&
    Array.isArray(r.matchedKeywords) &&
    r.matchedKeywords.every((c) => typeof c === "string") &&
    Array.isArray(r.missingKeywords) &&
    r.missingKeywords.every((c) => typeof c === "string") &&
    Array.isArray(r.changes) &&
    r.changes.every((c) => typeof c === "string")
  );
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const jd = formData.get("jd") as string;

    if (!file || !jd) {
      return NextResponse.json(
        { error: "Missing file or job description" },
        { status: 400 },
      );
    }

    if (file.type !== ALLOWED_FILE_TYPE) {
      return NextResponse.json(
        { error: "Only PDF files are allowed" },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      return NextResponse.json(
        { error: `File size must be under ${MAX_FILE_SIZE_MB}MB` },
        { status: 400 },
      );
    }

    const sanitizedJD = jd.slice(0, MAX_JD_CHARS);

    const buffer = Buffer.from(await file.arrayBuffer());

    let resumeText = "";

    try {
      const pdf = (await import("pdf-parse-fork")).default;
      const data = await pdf(buffer);
      resumeText = data.text || "";
    } catch (err) {
      console.error("PDF parse error:", err);
      return NextResponse.json(
        { error: "Failed to read PDF" },
        { status: 500 },
      );
    }

    if (!resumeText.trim()) {
      return NextResponse.json(
        {
          error:
            "No text could be extracted from this PDF. It may be a scanned image — please upload a text-based PDF.",
        },
        { status: 400 },
      );
    }

    resumeText = resumeText.slice(0, MAX_RESUME_CHARS);

    const prompt = `
You are an expert ATS resume optimizer.

Calculate "atsScore" (0-100) using this exact rubric — do NOT skip steps or default to a round/common number:
- Keyword & skills match with the job description (0-40 pts): count how many required skills/tools/qualifications from the JD actually appear in the resume.
- Quantifiable achievements (0-20 pts): presence of metrics, numbers, measurable results.
- Relevant experience alignment (0-20 pts): how closely past roles/responsibilities match the JD.
- ATS formatting readability (0-20 pts): clear standard section headers, no tables/columns/graphics that break text extraction.

Before producing atsScore, first identify:
- "matchedKeywords": keywords/skills from the job description found in the resume
- "missingKeywords": important keywords/skills from the job description NOT found in the resume

atsScore must be mathematically consistent with matchedKeywords and missingKeywords — more matches and fewer gaps should produce a higher score.

Rules:
- Keep "improvedResume" close to the original length — do not pad, repeat, or add unnecessary commentary.
- Return ONLY one valid JSON object, nothing else, in this exact shape:
{
   "improvedResume": "string",
  "atsScore": number,
  "matchedKeywords": ["string"],
  "missingKeywords": ["string"],
  "changes": ["string"]
}

Resume:
${resumeText}

Job Description:
${sanitizedJD}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a JSON API. Always respond with a single valid JSON object and nothing else. Do not include markdown fences or commentary.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" }, 
    });
    console.log("token usage:", response.usage); 

    const content = response.choices[0]?.message?.content || "";

    let result: unknown;

    try {
      result = JSON.parse(content);
    } catch {
      const match = content.match(/\{[\s\S]*\}/);
      if (match) result = JSON.parse(match[0]);
      else throw new Error("Invalid AI response");
    }

    if (!isValidResult(result)) {
      console.error("Unexpected AI response shape:", result);
      return NextResponse.json(
        {
          error: "AI returned an unexpected response format. Please try again.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("AI ERROR:", err);

    if (
      err?.status === 400 &&
      err?.error?.error?.code === "json_validate_failed"
    ) {
      return NextResponse.json(
        {
          error:
            "Your resume is too long or complex for the AI to fully rewrite in one pass. Try shortening it or simplifying formatting, then try again.",
        },
        { status: 413 },
      );
    }

    return NextResponse.json(
      { error: "AI processing failed" },
      { status: 500 },
    );
  }
}
