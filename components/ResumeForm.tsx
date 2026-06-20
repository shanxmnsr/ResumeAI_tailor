"use client";

import jsPDF from "jspdf";
import { useState, useRef, useCallback } from "react";

type ResultType = {
  improvedResume: string;
  changes: string[];
  atsScore: number;
};

const MAX_JD_CHARS = 5000;
const MAX_FILE_SIZE_MB = 5;

function ResumeSkeleton() {
  return (
    <div
      className="space-y-3 animate-pulse"
      aria-label="Loading optimized resume"
    >
      {[100, 90, 95, 80, 85, 70, 88, 75, 92, 60, 78, 83].map((w, i) => (
        <div
          key={i}
          className="h-3 rounded-full bg-slate-200"
          style={{ width: `${w}%` }}
        />
      ))}
    </div>
  );
}

function InsightsSkeleton() {
  return (
    <div className="space-y-3 animate-pulse" aria-label="Loading insights">
      {[90, 75, 85, 70].map((w, i) => (
        <div key={i} className="flex gap-3 items-center">
          <div className="h-4 w-4 rounded-full bg-slate-200 shrink-0" />
          <div
            className="h-3 rounded-full bg-slate-200"
            style={{ width: `${w}%` }}
          />
        </div>
      ))}
    </div>
  );
}

// Score ring component
function ScoreRing({ score }: { score: number }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#10b981" : score >= 50 ? "#f59e0b" : "#f43f5e";
  const label =
    score >= 80
      ? "Strong match"
      : score >= 50
        ? "Needs improvement"
        : "Low match";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-24 w-24 sm:h-28 sm:w-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="10"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-extrabold text-slate-800">
            {score}
          </span>
        </div>
      </div>
      <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase"
        style={{ color }}
      >
        {label}
      </p>
    </div>
  );
}

export default function ResumeForm() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultType | null>(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File validation
  const validateAndSetFile = (selected: File) => {
    if (selected.type !== "application/pdf") {
      setError("Only PDF files are accepted.");
      return;
    }
    if (selected.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setError(`File must be under ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }
    setError("");
    setFile(selected);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) validateAndSetFile(selected);
  };

  // Drag and drop
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) validateAndSetFile(dropped);
  }, []);

  // Submit
  const handleSubmit = async () => {
    setError("");
    if (!file) return setError("Upload your resume as a PDF to continue.");
    if (!jd.trim()) return setError("Paste the job description to continue.");

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("jd", jd.slice(0, MAX_JD_CHARS));

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setResult(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch {
      setError("Network error — check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.improvedResume) return;
    await navigator.clipboard.writeText(result.improvedResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // PDF download
  const downloadPDF = () => {
    if (!result?.improvedResume) return;
    const doc = new jsPDF();
    const margin = 15;
    const pageWidth = doc.internal.pageSize.getWidth();
    const usableWidth = pageWidth - margin * 2;
    const lineHeight = 7;
    let y = margin;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    result.improvedResume.split("\n").forEach((para) => {
      const lines = doc.splitTextToSize(para, usableWidth);
      lines.forEach((line: string) => {
        if (y + lineHeight > doc.internal.pageSize.getHeight() - margin) {
          doc.addPage();
          y = margin;
        }
        const isHeading =
          /^[A-Z\s]{4,}$/.test(line.trim()) || line.trim().endsWith(":");
        doc.setFont("helvetica", isHeading ? "bold" : "normal");
        doc.text(line, margin, y);
        y += lineHeight;
      });
      y += 2;
    });

    doc.save("ResumeAI-Tailor.pdf");
  };

  const jdCounterColor =
    jd.length >= MAX_JD_CHARS
      ? "text-red-400"
      : jd.length >= MAX_JD_CHARS * 0.8
        ? "text-amber-400"
        : "text-slate-400";

  return (
    <section
      id="optimizer"
      className="relative overflow-hidden py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 backdrop-blur-sm shadow-sm">
            <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-sm font-medium text-violet-700">
              Resume Optimization Studio
            </span>
          </div>

          <h2 className="mt-5 text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-700">
            Transform Your Resume
            <span className="block bg-gradient-to-r from-violet-900 via-purple-600 to-indigo-900 bg-clip-text text-transparent">
              With AI Precision
            </span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-base text-slate-600">
            Upload your resume, paste the job description, and get an
            AI-optimized version tailored for ATS systems and recruiters.
          </p>
        </div>

        {/* MAIN STUDIO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* LEFT inputs */}
          <div className="lg:col-span-4 space-y-5">
            {/* Upload */}
            <div className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/60 ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 transition-all duration-300 ease-out hover:-translate-y-1">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                Upload Resume
              </h3>

              <div
                role="button"
                tabIndex={0}
                aria-label="Upload resume PDF"
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) =>
                  e.key === "Enter" && fileInputRef.current?.click()
                }
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 cursor-pointer transition-all outline-none
                  focus-visible:ring-4 focus-visible:ring-violet-200
                  ${
                    isDragging
                      ? "border-violet-500 bg-violet-50 scale-[1.01]"
                      : file
                        ? "border-emerald-300 bg-emerald-50"
                        : "border-violet-200 hover:border-violet-400 hover:bg-violet-50/50"
                  }`}
              >
                <div className="mb-3 flex items-center justify-center">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300
      ${
        isDragging
          ? "border-violet-400 bg-violet-50"
          : file
            ? "border-emerald-400 bg-emerald-50"
            : "border-slate-200 bg-slate-50"
      }`}
                  >
                    <div
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300
        ${
          isDragging
            ? "bg-violet-500"
            : file
              ? "bg-emerald-500"
              : "bg-slate-300"
        }`}
                    />
                  </div>
                </div>

                <p className="font-semibold text-slate-700 text-center truncate max-w-[180px] sm:max-w-[220px]">
                  {file ? file.name : "Drop PDF here or click to browse"}
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  {file
                    ? `${(file.size / 1024).toFixed(1)} KB · PDF`
                    : `PDF only · max ${MAX_FILE_SIZE_MB} MB`}
                </p>

                {file && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                    }}
                    className="mt-3 text-xs text-red-400 hover:text-red-600 underline transition"
                    aria-label="Remove uploaded file"
                  >
                    Remove file
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* JD */}
            <div className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/60 ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 transition-all duration-300 ease-out hover:-translate-y-1">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                Job Description
              </h3>

              <textarea
                id="jd-textarea"
                value={jd}
                onChange={(e) => setJd(e.target.value.slice(0, MAX_JD_CHARS))}
                rows={8}
                placeholder="Paste the job description here..."
                aria-label="Job description"
                className="w-full rounded-2xl border border-slate-200 p-4 text-sm focus:border-violet-400 focus:ring-4 focus:ring-violet-100 outline-none resize-none transition"
              />

              <div className="flex justify-between items-center mt-1">
                {jd.length >= MAX_JD_CHARS * 0.8 &&
                  jd.length < MAX_JD_CHARS && (
                    <p className="text-xs text-amber-400">
                      Approaching character limit
                    </p>
                  )}
                {jd.length >= MAX_JD_CHARS && (
                  <p className="text-xs text-red-400">
                    Character limit reached
                  </p>
                )}
                <p className={`text-xs ml-auto ${jdCounterColor}`}>
                  {jd.length.toLocaleString()} / {MAX_JD_CHARS.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-2xl bg-red-50 border border-red-200 p-4 text-red-600 text-sm flex gap-2 items-start"
              >
                <span className="shrink-0 mt-0.5"></span>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              aria-busy={loading}
              aria-label={
                loading ? "Analyzing resume, please wait" : "Optimize resume"
              }
              className="w-full rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 py-4 text-white font-semibold shadow-lg hover:scale-[1.02] focus-visible:ring-4 focus-visible:ring-violet-300 transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 outline-none"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8z"
                    />
                  </svg>
                  Analyzing Resume…
                </span>
              ) : (
                "Optimize Resume →"
              )}
            </button>
          </div>

          {/* optimized resume */}
          <div
            ref={resultsRef}
            className="lg:col-span-5 transition-all duration-300 ease-out hover:-translate-y-1"
          >
            <div className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/60 ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 transition-all duration-300 ease-out hover:-translate-y-1">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  Optimized Resume
                </h3>

                <div className="flex items-center gap-2">
                  {result && !loading && (
                    <button
                      onClick={handleCopy}
                      aria-label="Copy resume to clipboard"
                      className="rounded-xl border border-slate-200 px-2.5 py-1.5 sm:px-3 text-xs font-medium text-slate-600 hover:border-violet-300 hover:text-violet-600 transition flex items-center gap-1"
                    >
                      {copied ? "Copied" : "Copy text"}
                    </button>
                  )}
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                    AI Generated
                  </span>
                </div>
              </div>

              <div className="flex-1 min-h-[300px] sm:min-h-[400px]">
                {loading ? (
                  <ResumeSkeleton />
                ) : result ? (
                  <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700 font-sans">
                    {result.improvedResume}
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center justify-center h-full text-center py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-72 h-72 bg-violet-200/20 blur-[120px] rounded-full" />
                    </div>

                    {/* document preview card */}
                    <div className="relative mb-8">
                      <div className="w-16 h-20 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/40 shadow-[0_10px_20px_rgba(0,0,0,0.12)]" />

                      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/60" />
                      <div className="absolute top-3 left-3 right-3 space-y-2 opacity-80">
                        <div className="h-2 w-10 bg-slate-300/60 rounded-full" />
                        <div className="h-2 w-12 bg-slate-200/60 rounded-full" />
                        <div className="h-2 w-8 bg-slate-200/50 rounded-full" />
                      </div>
                    </div>

                    {/* heading */}
                    <h4 className="text-base sm:text-lg font-semibold text-slate-800 relative">
                      Your optimized resume will appear here
                    </h4>

                    {/* description */}
                    <p className="text-slate-500 mt-3 max-w-sm text-sm leading-relaxed relative">
                      Upload a resume and job description to generate AI
                      improvements
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT — score + insights + download */}
          <div className="lg:col-span-3 space-y-5">
            {/* ATS Score */}
            <div className="relative rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/60 ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 transition-all duration-300 ease-out hover:-translate-y-1">
              <div className="absolute inset-0 bg-violet-400/20 blur-3xl rounded-full scale-90 -z-10" />
              <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase">
                ATS Score
              </p>

              {loading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="h-28 w-28 rounded-full bg-slate-200 animate-pulse mx-auto" />
                  <div className="h-4 w-24 rounded-full bg-slate-200 animate-pulse" />
                </div>
              ) : result ? (
                <ScoreRing score={result.atsScore} />
              ) : (
                <div className="flex flex-col items-center gap-2 py-4">
                  <div className="text-4xl font-extrabold text-slate-300">
                    --
                  </div>
                  <p className="text-xs text-slate-400">
                    Score appears after analysis
                  </p>
                </div>
              )}

              {result && !loading && (
                <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                  Based on keyword alignment, formatting, and role relevance.
                </p>
              )}
            </div>

            {/* AI Insights */}
            <div className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/60 ring-1 ring-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 transition-all duration-300 ease-out hover:-translate-y-1">
              <h3 className="font-bold text-base text-slate-900 mb-4">
                What changed
              </h3>

              {loading ? (
                <InsightsSkeleton />
              ) : result &&
                Array.isArray(result.changes) &&
                result.changes.length > 0 ? (
                <ul className="space-y-3 text-sm text-slate-600">
                  {result.changes.map((change, index) => (
                    <li key={index} className="flex gap-3 items-start">
                      <span className="text-emerald-500 mt-0.5 shrink-0 font-bold">
                        <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      </span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-3">
                  {[
                    "Keyword alignment",
                    "Tone & clarity",
                    "Role relevance",
                    "ATS formatting",
                  ].map((label) => (
                    <div key={label} className="flex gap-3 items-center">
                      <div className="h-2 w-2 rounded-full bg-slate-200 shrink-0" />
                      <span className="text-sm text-slate-300">{label}</span>
                    </div>
                  ))}
                  <p className="text-xs text-slate-400 mt-2">
                    {result
                      ? "No insights returned."
                      : "Improvements appear here after analysis."}
                  </p>
                </div>
              )}
            </div>

            {/* Download */}
            {result && !loading && (
              <button
                onClick={downloadPDF}
                className="w-full rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 py-3.5 sm:py-4 text-white font-semibold shadow-lg hover:scale-[1.02] focus-visible:ring-4 focus-visible:ring-violet-300 transition outline-none"
                aria-label="Download optimized resume as PDF"
              >
                Download as PDF ↓
              </button>
            )}
          </div>
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {loading && "Analyzing your resume, please wait."}
        {result &&
          !loading &&
          `Analysis complete. Your ATS score is ${result.atsScore}.`}
        {error && `Error: ${error}`}
      </div>
    </section>
  );
}
