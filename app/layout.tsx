
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ResumeAI Tailor",
  description: "AI-powered resume optimizer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body
        className="min-h-full flex flex-col font-sans text-slate-900"
        style={{
          background: `
            radial-gradient(circle at 15% 20%, rgba(139,92,246,0.18), transparent 40%),
            radial-gradient(circle at 85% 25%, rgba(168,85,247,0.15), transparent 45%),
            radial-gradient(circle at 50% 80%, rgba(99,102,241,0.12), transparent 40%),
            #faf8ff
          `,
        }}
      >
        {children}
      </body>
    </html>
  );
}