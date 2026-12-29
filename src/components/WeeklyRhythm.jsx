import { motion } from 'framer-motion';
import {
  BookOpen,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  Cpu,
  Layers,
  Terminal,
} from 'lucide-react';
import { WEEKLY_SCHEDULE } from '../data/content.js';

const ICON_MAP = {
  BookOpen,
  Code2,
  Layers,
  Cpu,
  Terminal,
  BriefcaseBusiness,
  Brain,
};

export default function WeeklyRhythm() {
  const weekdays = WEEKLY_SCHEDULE.filter((d) => d.category === 'weekday');
  const weekend = WEEKLY_SCHEDULE.filter((d) => d.category !== 'weekday');

  return (
    <section
      id="weekly-plan"
      className="relative overflow-hidden bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-brand/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-sky-accent/15 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand shadow-sm">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            Weekly Learning Rhythm
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem]">
            Small Steps. Every Day.{' '}
            <span className="text-gradient-brand">Big Results.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.06rem]">
            A sustainable seven-day rhythm balancing focused coding practice, interview
            readiness, and aptitude mastery.
          </p>
        </motion.div>

        {/* Weekdays: Monday - Friday */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {weekdays.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || BookOpen;
            return (
              <motion.article
                key={item.day}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-[0_8px_26px_-18px_rgba(11,18,32,0.14)] transition-all duration-200 hover:border-brand/35 hover:shadow-[0_16px_34px_-16px_rgba(37,99,235,0.22)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                    {item.short}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-extrabold text-ink">
                  {item.day}
                </h3>
                <p className="mt-1 inline-flex w-fit items-center rounded-md bg-brand/[0.08] px-2 py-0.5 text-[11px] font-bold text-brand">
                  {item.type}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>

                <div className="mt-auto pt-4">
                  <span className="block border-t border-ink/[0.06] pt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                    Focus: <span className="text-ink-soft">{item.focus}</span>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Weekend Spotlight: Saturday & Sunday */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {weekend.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || BriefcaseBusiness;
            const isSaturday = item.category === 'saturday';

            return (
              <motion.article
                key={item.day}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`relative overflow-hidden rounded-[1.6rem] p-6 sm:p-7 ${
                  isSaturday
                    ? 'bg-ink text-white shadow-[0_22px_50px_-20px_rgba(11,18,32,0.5)]'
                    : 'bg-gradient-brand text-white shadow-[0_22px_50px_-20px_rgba(37,99,235,0.5)]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-[50px] ${
                    isSaturday ? 'bg-brand/45' : 'bg-white/25'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-grid-dark opacity-30"
                />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                  <span
                    className={`inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl ${
                      isSaturday
                        ? 'bg-brand/25 text-sky-accent ring-1 ring-sky-accent/35'
                        : 'bg-white/20 text-white ring-1 ring-white/30'
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-2xl font-extrabold text-white">
                        {item.day}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          isSaturday
                            ? 'bg-sky-accent/20 text-sky-accent ring-1 ring-sky-accent/30'
                            : 'bg-white text-brand shadow-sm'
                        }`}
                      >
                        {item.type}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[0.96rem] leading-relaxed text-white/88">
                      {item.description}
                    </p>

                    <p
                      className={`mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.09em] ${
                        isSaturday ? 'text-white/70' : 'text-white/85'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSaturday ? 'bg-sky-accent' : 'bg-white'
                        }`}
                        aria-hidden="true"
                      />
                      Weekend Highlight · {item.focus}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
