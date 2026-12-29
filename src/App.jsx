import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Curriculum from './components/Curriculum.jsx';
import WeeklyRhythm from './components/WeeklyRhythm.jsx';
import Benefits from './components/Benefits.jsx';
import FAQ from './components/FAQ.jsx';
import SignupForm from './components/SignupForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-ink flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Curriculum />
        <WeeklyRhythm />
        <Benefits />
        <FAQ />
        <SignupForm />
      </main>

      <Footer />
    </div>
  );
}
