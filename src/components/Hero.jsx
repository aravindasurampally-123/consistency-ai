import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  Compass,
  Flame,
  Sparkles,
  Terminal,
  Trophy,
  TrendingUp,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const WEEK_STREAK = [
  { label: 'M', active: true, kind: 'Practice' },
  { label: 'T', active: true, kind: 'Practice' },
  { label: 'W', active: true, kind: 'Practice' },
  { label: 'T', active: true, kind: 'Practice' },
  { label: 'F', active: true, kind: 'Practice' },
  { label: 'S', active: true, kind: 'Interview' },
  { label: 'S', active: true, kind: 'Aptitude' },
];

export default function Hero() {
  const scrollToSection = (event, selector) => {
    event.preventDefault();
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface pb-16 pt-10 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[5%] h-[420px] w-[420px] rounded-full bg-sky-accent/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-40 h-[360px] w-[360px] rounded-full bg-brand/12 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy + CTAs + Learning Journey card */}
          <div className="lg:col-span-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand/20 bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand shadow-sm sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-accent" aria-hidden="true" />
              <span className="truncate">Your Journey to Tech Starts Here</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="mt-6 font-display text-[2.25rem] font-extrabold leading-[1.09] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.45rem]"
            >
              Build Skills.{' '}
              <span className="text-gradient-brand inline-block">Stay Consistent.</span>{' '}
              Become Industry Ready.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.08rem]"
            >
              Master Python, DSA and aptitude through a structured 12-week learning journey
              designed to prepare you for technical interviews.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#join"
                onClick={(e) => scrollToSection(e, '#join')}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.62)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-10px_rgba(37,99,235,0.72)] active:translate-y-0"
              >
                Join the Course
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#curriculum"
                onClick={(e) => scrollToSection(e, '#curriculum')}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-ink/12 bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:text-brand hover:shadow-md active:translate-y-0"
              >
                <Compass className="h-4 w-4 text-brand" aria-hidden="true" />
                Explore Curriculum
              </a>
            </motion.div>

            {/* Small Learning Journey Card */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="mt-9 max-w-md rounded-2xl border border-brand/15 bg-white/95 p-4 shadow-[0_14px_34px_-16px_rgba(37,99,235,0.22)] backdrop-blur-sm sm:p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                      Your Learning Journey
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-ink-soft">
                      Consistency is the key to success.
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-gradient-brand px-3 py-1 font-display text-xs font-bold text-white tabular-nums shadow-sm">
                  Week 01 / 12
                </span>
              </div>

              <div className="mt-3.5 flex items-center gap-1.5" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${
                      i === 0 ? 'bg-gradient-brand' : 'bg-surface-strong'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column: Custom Learning Dashboard Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Floating educational icons */}
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-3 -top-4 z-20 hidden h-12 w-12 items-center justify-center rounded-2xl border border-brand/15 bg-white text-brand shadow-[0_12px_28px_-10px_rgba(37,99,235,0.3)] sm:flex lg:-left-6"
            >
              <Code2 className="h-5 w-5" />
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -right-2 top-8 z-20 hidden h-11 w-11 items-center justify-center rounded-2xl border border-sky-accent/25 bg-white text-sky-accent shadow-[0_12px_28px_-10px_rgba(79,179,240,0.4)] sm:flex lg:-right-4"
            >
              <Brain className="h-5 w-5" />
            </motion.div>

            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
              className="absolute -bottom-4 right-8 z-20 hidden items-center gap-2 rounded-full border border-brand/15 bg-white px-3.5 py-2 text-xs font-bold text-ink shadow-[0_12px_28px_-10px_rgba(11,18,32,0.18)] sm:flex"
            >
              <Trophy className="h-4 w-4 text-brand" />
              <span>Interview Ready Path</span>
            </motion.div>

            {/* Main dashboard window */}
            <div
              role="img"
              aria-label="Illustration of the Consistency.AI learning dashboard showing Python fundamentals progress, DSA roadmap preview, weekly consistency tracker, and student growth curve."
              className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/95 p-4 shadow-[0_24px_60px_-20px_rgba(11,18,32,0.16),0_0_0_1px_rgba(37,99,235,0.08)] backdrop-blur-xl sm:p-6"
            >
              {/* Subtle top bar */}
              <div className="flex items-center justify-between gap-2 border-b border-ink/[0.06] pb-3.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-accent/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-ink-soft">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Consistency.AI Studio
                </div>
                <span className="text-[11px] font-semibold text-brand tabular-nums">
                  Days 1–84
                </span>
              </div>

              {/* Dashboard content grid */}
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {/* Python Learning Card */}
                <div className="rounded-2xl border border-brand/15 bg-gradient-to-br from-surface to-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-bold text-brand">
                      Phase 1
                    </span>
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-ink">
                    Python Fundamentals
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    12 Weeks · Days 1–84
                  </p>

                  {/* Mini stylized code bar */}
                  <div className="mt-3 rounded-xl bg-ink p-2.5 font-mono text-[11px] leading-relaxed text-white/90">
                    <p>
                      <span className="text-sky-accent">def</span>{' '}
                      <span className="text-white">stay_consistent</span>():
                    </p>
                    <p className="pl-3 text-white/75">
                      return <span className="text-sky-accent">&quot;industry ready&quot;</span>
                    </p>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-ink-muted">Core track</span>
                      <span className="text-brand tabular-nums">12 / 12 modules</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-brand/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '78%' }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-brand"
                      />
                    </div>
                  </div>
                </div>

                {/* DSA Progress Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-brand-deep p-4 text-white shadow-[0_14px_30px_-14px_rgba(37,99,235,0.6)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/18 text-white backdrop-blur-sm">
                        <Brain className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                        Week 13+
                      </span>
                    </div>
                    <p className="mt-3 font-display text-sm font-bold text-white">
                      DSA Progress Track
                    </p>
                    <p className="mt-0.5 text-xs text-white/80">
                      10 core interview topics
                    </p>

                    <ul className="mt-3.5 space-y-2 text-[11px] font-medium text-white/90">
                      {[
                        { name: 'Arrays & Strings', pct: '90%' },
                        { name: 'Trees & Graphs', pct: '68%' },
                        { name: 'Dynamic Programming', pct: '52%' },
                      ].map((item) => (
                        <li key={item.name}>
                          <div className="flex items-center justify-between">
                            <span>{item.name}</span>
                            <span className="tabular-nums text-white/80">{item.pct}</span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                            <div
                              className="h-full rounded-full bg-white"
                              style={{ width: item.pct }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Weekly Consistency Indicator */}
              <div className="mt-3.5 rounded-2xl border border-ink/[0.07] bg-surface/75 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <Flame className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-bold text-ink sm:text-[13px]">
                      Weekly Consistency Rhythm
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand ring-1 ring-brand/15">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />7-day plan
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
                  {WEEK_STREAK.map((d, idx) => {
                    const isSat = idx === 5;
                    const isSun = idx === 6;
                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5">
                        <span
                          className={`flex h-9 w-full items-center justify-center rounded-xl text-xs font-bold transition-transform hover:-translate-y-0.5 ${
                            isSat
                              ? 'bg-ink text-white shadow-sm'
                              : isSun
                              ? 'bg-sky-accent text-white shadow-sm'
                              : 'bg-brand text-white shadow-sm'
                          }`}
                        >
                          {d.label}
                        </span>
                        <span className="hidden text-[10px] font-medium text-ink-muted sm:block">
                          {d.kind}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Student Learning Progress Sparkline */}
              <div className="mt-3.5 rounded-2xl border border-ink/[0.07] bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-xs font-bold text-ink sm:text-[13px]">
                      Student Learning Progress
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Steady daily momentum across 12 weeks
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand tabular-nums">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    +84 Days
                  </div>
                </div>

                <svg
                  viewBox="0 0 360 88"
                  className="mt-3 h-[76px] w-full overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="88" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#4FB3F0" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="progressStroke" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#4FB3F0" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                  {/* Soft horizontal guidelines */}
                  <line x1="0" y1="22" x2="360" y2="22" stroke="#0B1220" strokeOpacity="0.06" strokeDasharray="4 4" />
                  <line x1="0" y1="48" x2="360" y2="48" stroke="#0B1220" strokeOpacity="0.06" strokeDasharray="4 4" />
                  <line x1="0" y1="74" x2="360" y2="74" stroke="#0B1220" strokeOpacity="0.08" />

                  <path
                    d="M0 72 C36 68, 52 60, 86 54 C122 48, 146 52, 180 40 C216 28, 248 30, 286 18 C318 9, 342 10, 360 6 L360 74 L0 74 Z"
                    fill="url(#progressFill)"
                  />
                  <motion.path
                    d="M0 72 C36 68, 52 60, 86 54 C122 48, 146 52, 180 40 C216 28, 248 30, 286 18 C318 9, 342 10, 360 6"
                    stroke="url(#progressStroke)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.25, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <circle cx="86" cy="54" r="4" fill="#FFFFFF" stroke="#4FB3F0" strokeWidth="2.5" />
                  <circle cx="180" cy="40" r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
                  <circle cx="286" cy="18" r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
                  <circle cx="356" cy="7" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
                </svg>

                <div className="mt-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                  <span>Week 01</span>
                  <span>Week 04</span>
                  <span>Week 08</span>
                  <span className="text-brand">Week 12</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
