import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HelpCircle, Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content.js';

export default function FAQ() {
  const [openIds, setOpenIds] = useState(() => [FAQ_ITEMS[0].id]);
  const triggerRefs = useRef([]);

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleKeyDown = (event, index) => {
    const total = FAQ_ITEMS.length;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      triggerRefs.current[(index + 1) % total]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      triggerRefs.current[(index - 1 + total) % total]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      triggerRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      triggerRefs.current[total - 1]?.focus();
    }
  };

  return (
    <section id="faq" className="relative bg-surface py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-brand shadow-sm">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Got Questions?
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.65rem]">
            Frequently Asked <span className="text-gradient-brand">Questions</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-[1.06rem]">
            Everything you need to know about the roadmap, schedule, and getting started with
            Consistency.AI.
          </p>
        </motion.div>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIds.includes(item.id);
            const triggerId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-brand/30 bg-white shadow-[0_14px_34px_-18px_rgba(37,99,235,0.28)]'
                    : 'border-ink/[0.08] bg-white/90 hover:border-brand/25 hover:bg-white'
                }`}
              >
                <h3>
                  <button
                    ref={(el) => {
                      triggerRefs.current[idx] = el;
                    }}
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-[1rem] font-bold leading-snug text-ink sm:text-[1.06rem]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen
                          ? 'bg-gradient-brand text-white shadow-sm'
                          : 'bg-surface text-brand'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-ink/[0.06] px-5 pb-5 pt-3.5 text-sm leading-relaxed text-ink-muted sm:px-6 sm:pb-6 sm:text-[0.96rem]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
