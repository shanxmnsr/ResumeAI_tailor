
"use client";

export default function Navbar() {
  return (
    <header className="sticky top-3 sm:top-4 z-50 px-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-3xl sm:rounded-4xl border border-white/60 bg-white/70 px-4 py-3 sm:px-6 sm:py-4 backdrop-blur-xl shadow-xl shadow-violet-100/50">
          {/* LOGO */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 text-sm sm:text-base font-bold text-white shadow-lg">
              AI
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base sm:text-xl font-extrabold text-slate-900">
                ResumeAI Tailor
              </h1>

              <p className="hidden sm:block text-xs text-slate-500">
                AI Resume Optimizer
              </p>
            </div>
          </div>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#optimizer"
              className="text-sm font-medium text-slate-600 transition hover:text-violet-600"
            >
              Resume Studio
            </a>
          </nav>

          {/* CTA */}
          <button
            onClick={() => {
              document.getElementById("optimizer")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="shrink-0 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-3 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}