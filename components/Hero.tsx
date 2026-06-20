export default function Hero() {
  return (
    <section className="px-4 sm:px-6 lg:px-5">
  <div className="py-12 sm:py-16 lg:py-22">
        <div className="grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 backdrop-blur-sm shadow-sm">
              <div className="h-2 w-2 rounded-full bg-violet-500" />
              <span className="text-xs sm:text-sm font-medium text-violet-700">
                AI Resume Optimization Platform
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-700 sm:text-5xl md:text-6xl lg:text-7xl">
              build a Resume
              <span className="mt-2 block bg-gradient-to-r from-violet-800 via-purple-600 to-indigo-900 bg-clip-text text-transparent">
                Recruiters Notice
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-sm">
              Upload your resume, paste a job description, and let AI optimize
              your resume for ATS systems, recruiter visibility, and stronger
              interview opportunities.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#optimizer"
                className="group relative inline-flex rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 py-3 sm:px-8 sm:py-4 font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/40 active:translate-y-0 active:scale-[0.98]"
              >
                <span className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative z-10">Optimize My Resume</span>
              </a>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
              {/* Stat 1 */}
              <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200/40">
                <div className="absolute -inset-10 bg-gradient-to-r from-violet-100/40 via-transparent to-indigo-100/40 opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-100" />

                <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-violet-500 to-indigo-500 opacity-60" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold tracking-tight text-slate-900">
                      95%
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      ATS Match Accuracy
                    </p>
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-200/40">
                <div className="absolute -inset-10 bg-gradient-to-r from-indigo-100/40 via-transparent to-blue-100/40 opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-100" />

                <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-indigo-500 to-blue-500 opacity-60" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold tracking-tight text-slate-900">
                      10x
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      Faster Optimization
                    </p>
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-200/40">
                <div className="absolute -inset-10 bg-gradient-to-r from-emerald-100/40 via-transparent to-green-100/40 opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-100" />

                <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-emerald-500 to-green-500 opacity-60" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-2xl font-bold tracking-tight text-slate-900">
                      AI
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      Powered Analysis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE PREVIEW */}
          <div className="relative mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-200/30 via-purple-200/20 to-indigo-200/30 blur-3xl" />

            <div className="absolute -left-6 top-12 z-20 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-xl hidden sm:block">
              <p className="text-xs font-medium text-slate-500 mb-4">
                ATS Score Increase
              </p>
              <p className="text-lg font-bold text-emerald-600">+34</p>
            </div>

            {/* Floating Badge 2 */}
            <div className="absolute -right-4 top-24 z-20 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-xl hidden sm:block">
              <p className="text-xs font-medium text-slate-500">
                Keywords Matched
              </p>
              <p className="text-lg font-bold text-violet-600">14</p>
            </div>

            {/* Floating Badge 3 */}
            <div className="absolute bottom-10 -right-6 z-20 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-xl hidden sm:block">
              <p className="text-xs font-medium text-slate-500">Job Match</p>
              <p className="text-lg font-bold text-indigo-600">92%</p>
            </div>

            {/* Main Card */}
            <div className="relative rounded-[36px] border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[24px] sm:rounded-[30px] bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-4 sm:p-6">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm text-slate-500">
                      Resume Optimization
                    </p>

                    <h3 className="font-semibold text-slate-800">
                      Before vs After
                    </h3>
                  </div>

                  <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700">
                    AI Powered
                  </span>
                </div>

                {/* BEFORE */}
                <div className="rounded-3xl border border-red-100 bg-white p-4 sm:p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-semibold text-slate-800">Before</h4>

                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      ATS 58
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>Missing industry keywords</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>Weak professional summary</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>Generic project descriptions</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>Low recruiter visibility</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center py-6">
                  <div className="rounded-full border border-violet-200 bg-white p-4 shadow-sm">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-violet-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </div>

                {/* AFTER */}
                <div className="rounded-3xl border border-emerald-100 bg-white p-4 sm:p-5 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-semibold text-slate-800">After</h4>

                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                      ATS 92
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span>High-value keywords added</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span>Stronger professional summary</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span>Impact-focused project descriptions</span>
                    </div>

                    <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-600">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span>Improved ATS compatibility</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
