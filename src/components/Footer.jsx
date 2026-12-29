import { ArrowUpRight, Github } from 'lucide-react';
import { BrandLogo } from './Navbar.jsx';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Weekly Plan', href: '#weekly-plan' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Join Course', href: '#join' },
];

export default function Footer() {
  const handleLinkClick = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      {/* Blue top accent line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-brand via-sky-accent to-brand"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-56 w-56 rounded-full bg-brand/20 blur-[90px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand block */}
          <div className="md:col-span-6">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-flex rounded-lg"
              aria-label="Back to Consistency.AI top"
            >
              <BrandLogo dark />
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">
              A structured AI and programming roadmap designed to help students master Python,
              DSA, and aptitude through steady daily consistency and interview-focused
              practice.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-sky-accent">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project info */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-sky-accent">
              Built With Purpose
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              A5 Frontend Developer assignment crafted with React, Vite, Tailwind CSS, Lucide
              React, and Framer Motion.
            </p>
            <a
              href="https://github.com/aravindasurampally-123"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white/90 transition-colors hover:border-sky-accent/50 hover:bg-white/[0.12] hover:text-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              aravindasurampally-123
              <ArrowUpRight className="h-3.5 w-3.5 text-sky-accent" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <p>© 2026 Consistency.AI. All rights reserved.</p>
          <p className="text-white/50">
            Learn consistently. Practice daily. Grow confidently.
          </p>
        </div>
      </div>
    </footer>
  );
}
