# Consistency.AI

A modern, responsive educational landing page for **Consistency.AI** — a structured AI and programming learning journey focused on **Python Fundamentals (12 Weeks / Days 1–84)**, **Data Structures and Algorithms (starting Week 13)**, and a **7-day weekly learning rhythm** including Interview Day and Aptitude Practice.

Built as the **A5 Frontend Developer assignment** by [aravindasurampally-123](https://github.com/aravindasurampally-123).

## Features

- **Sticky Navigation Bar**: Active section highlighting on scroll, smooth scrolling, gradient CTA button, and an accessible mobile hamburger menu.
- **Hero Section**: Headline with blue gradient accent, dual CTAs, a compact *Your Learning Journey (Week 01 / 12)* card, and a custom learning dashboard illustration (Python card, DSA track, 7-day consistency indicator, SVG growth curve, and floating educational icons — zero stock photography).
- **Structured Curriculum**:
  - **Part 1 — Python Fundamentals**: Complete 12-week roadmap (Days 1–84) in responsive cards.
  - **Part 2 — Data Structures and Algorithms**: Distinct blue-gradient showcase covering 10 core interview topics starting from Week 13.
- **Weekly Learning Rhythm**: 7 day cards with Monday–Friday (*Learning + Practice*), visually distinctive Saturday (*Interview Day*) and Sunday (*Aptitude Practice*) spotlights.
- **Why Consistency.AI?**: Four animated benefit cards covering structured learning, daily practice, interview preparation, and consistent growth.
- **Accessible FAQ Accordion**: Six questions allowing multiple items open simultaneously, with Plus/Minus icons, smooth Framer Motion transitions, keyboard navigation (`Enter`/`Space`, `ArrowUp`/`ArrowDown`, `Home`/`End`), and proper ARIA attributes.
- **Client-Side Registration Form**: Validates Full Name (required, min 2 characters, trimmed), Email Address (valid format), and Phone Number (10-digit Indian mobile number with optional `+91` prefix). Displays an honest frontend-only validation confirmation without sending data to a server or claiming seat booking.
- **Footer**: Dark ink theme with blue accents, quick links, GitHub profile link, and copyright notice.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** (respects `prefers-reduced-motion` via `MotionConfig`)
- **Lucide React** icons
- **Plus Jakarta Sans** & **Inter** typography

## Project Structure

```text
consistency-ai/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── content.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Curriculum.jsx
        ├── WeeklyRhythm.jsx
        ├── Benefits.jsx
        ├── FAQ.jsx
        ├── SignupForm.jsx
        └── Footer.jsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Author

- GitHub: [@aravindasurampally-123](https://github.com/aravindasurampally-123)
