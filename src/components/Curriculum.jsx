import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Binary,
  Blocks,
  Braces,
  CalendarRange,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  FileCode2,
  FolderGit2,
  GitBranch,
  Layers,
  ListTree,
  Network,
  Repeat,
  Rocket,
  Search,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { DSA_TOPICS, PYTHON_WEEKS } from '../data/content.js';

const WEEK_ICONS = [
  Terminal,
  Braces,
  GitBranch,
  Repeat,
  FileCode2,
  Layers,
  Database,
  Blocks,
  Code2,
  FolderGit2,
  Sparkles,
  Rocket,
];

const DSA_ICONS = [
  Layers,
  Search,
  Workflow,
  ListTree,
  Repeat,
  Network,
  GitBranch,
  Binary,
  Clock,
  CheckCircle2,
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand">
            <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" />
            Structured Curriculum
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem]">
            Your Roadmap to{' '}
            <span className="text-gradient-brand">Technical Excellence</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.06rem]">
            A structured learning path from programming fundamentals to interview-ready
            problem-solving.
          </p>
        </motion.div>

        {/* PART 1: Python Fundamentals */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand/15 bg-surface p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand">
                Part 1
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-[1.7rem]">
                Python Fundamentals
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Daily guided practice building rock-solid programming fluency before algorithms.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink shadow-sm ring-1 ring-ink/10 tabular-nums">
                Duration: 12 Weeks
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-2 text-xs font-bold text-white shadow-sm tabular-nums">
                Days 1–84
              </span>
            </div>
          </div>

          {/* 12 Weeks Grid */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PYTHON_WEEKS.map((item, idx) => {
              const Icon = WEEK_ICONS[idx % WEEK_ICONS.length];
              return (
                <motion.article
                  key={item.week}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: Math.min((idx % 4) * 0.05, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-[0_6px_24px_-16px_rgba(11,18,32,0.12)] transition-all duration-200 hover:border-brand/35 hover:shadow-[0_16px_34px_-14px_rgba(37,99,235,0.22)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-brand transition-colors duration-200 group-hover:bg-gradient-brand group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink-muted tabular-nums">
                      {item.days}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="font-display text-xs font-extrabold uppercase tracking-[0.08em] text-brand tabular-nums">
                      Week {item.week}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-ink/20" aria-hidden="true" />
                    <span className="text-[11px] font-medium text-ink-muted">
                      {item.tag}
                    </span>
                  </div>

                  <h4 className="mt-1.5 font-display text-[1.02rem] font-bold leading-snug text-ink">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Transition connector */}
        <div
          className="my-8 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-brand"
          aria-hidden="true"
        >
          <span className="h-px w-12 bg-brand/25 sm:w-24" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 ring-1 ring-brand/20">
            <ArrowDownRight className="h-3.5 w-3.5" />
            After Day 84
          </span>
          <span className="h-px w-12 bg-brand/25 sm:w-24" />
        </div>

        {/* PART 2: Data Structures and Algorithms (Blue Gradient Card) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-brand-deep p-6 text-white shadow-[0_26px_60px_-20px_rgba(37,99,235,0.52)] sm:p-9 lg:p-11"
        >
          {/* Decorative layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-accent/35 blur-[80px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-white/15 blur-[80px]"
          />

          <div className="relative">
            <div className="flex flex-col justify-between gap-4 border-b border-white/20 pb-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/18 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                  Part 2 · Phase Two
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl lg:text-[2.15rem]">
                  Data Structures and Algorithms
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                  Transition smoothly from Python mastery into core algorithmic thinking,
                  complexity analysis, and structured interview problem solving.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.06em] text-brand shadow-md tabular-nums">
                  <Sparkles className="h-3.5 w-3.5 text-sky-accent" aria-hidden="true" />
                  Starting from Week 13
                </span>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {DSA_TOPICS.map((topic, idx) => {
                const Icon = DSA_ICONS[idx % DSA_ICONS.length];
                return (
                  <motion.div
                    key={topic.index}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col rounded-2xl border border-white/20 bg-white/[0.12] p-4 backdrop-blur-md transition-colors duration-200 hover:bg-white/[0.2]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-bold text-white/70 tabular-nums">
                        {topic.index}
                      </span>
                    </div>
                    <h4 className="mt-3.5 font-display text-sm font-bold leading-snug text-white">
                      {topic.title}
                    </h4>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
