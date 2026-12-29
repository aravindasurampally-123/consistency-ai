import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Menu, Sparkles, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content.js';

export function BrandLogo({ dark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.55)]">
        <GraduationCap className="h-5 w-5" aria-hidden="true" />
        <Sparkles
          className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-white p-[1.5px] text-brand shadow-sm"
          aria-hidden="true"
        />
      </span>
      <span
        className={`font-display text-[1.15rem] font-extrabold tracking-tight ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        Consistency
        <span className={dark ? 'text-sky-accent' : 'text-gradient-brand'}>.AI</span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const sectionIds = ['home', 'curriculum', 'weekly-plan', 'faq', 'join'];
      const probeY = window.scrollY + 140;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id === 'join' ? 'faq' : id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        current = 'faq';
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event, href, id) => {
    event.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      if (id && id !== 'join') setActiveId(id);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink/[0.08] bg-white/90 shadow-[0_6px_28px_-14px_rgba(11,18,32,0.14)] backdrop-blur-xl'
          : 'border-b border-transparent bg-surface/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          className="rounded-lg py-1 transition-opacity hover:opacity-90"
          aria-label="Consistency.AI home"
        >
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-brand'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-brand/[0.09] ring-1 ring-brand/15"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href="#join"
            onClick={(e) => handleNavClick(e, '#join', 'join')}
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(37,99,235,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.72)] active:translate-y-0"
          >
            Join the Course
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-white text-ink shadow-sm transition-colors hover:border-brand/30 hover:text-brand md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-b border-ink/10 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-5 pt-2 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand/[0.08] text-brand'
                        : 'text-ink-soft hover:bg-surface hover:text-brand'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                    )}
                  </a>
                );
              })}

              <a
                href="#join"
                onClick={(e) => handleNavClick(e, '#join', 'join')}
                className="mt-2 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(37,99,235,0.55)]"
              >
                Join the Course
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
