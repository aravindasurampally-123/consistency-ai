import { motion } from 'framer-motion';
import { Flame, Map, Sparkles, Target, TrendingUp } from 'lucide-react';
import { BENEFITS } from '../data/content.js';

const ICON_MAP = {
  Map,
  Flame,
  Target,
  TrendingUp,
};

export default function Benefits() {
  return (
    <section id="benefits" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Our Approach
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem]">
            Why <span className="text-gradient-brand">Consistency.AI?</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.06rem]">
            Designed to turn sporadic studying into a reliable system that prepares you for
            real technical interviews.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, idx) => {
            const Icon = ICON_MAP[benefit.icon] || Map;
            return (
              <motion.article
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/[0.08] bg-surface/65 p-6 transition-all duration-200 hover:border-brand/35 hover:bg-white hover:shadow-[0_20px_40px_-18px_rgba(37,99,235,0.24)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand/[0.07] transition-transform duration-300 group-hover:scale-125"
                />

                <div className="relative flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-[0_10px_22px_-8px_rgba(37,99,235,0.5)] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xs font-extrabold text-brand/45 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-xl font-extrabold text-ink">
                  {benefit.title}
                </h3>

                <p className="relative mt-2 text-sm font-semibold leading-relaxed text-ink-soft">
                  {benefit.description}
                </p>

                <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">
                  {benefit.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
