import { useState, useCallback, useEffect } from 'react';
import { Info, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-theme');
    } else {
      root.classList.remove('light-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showPlaceholderToast = useCallback((label) => {
    setToast(
      `${label} is currently a placeholder. Update src/data/portfolioData.js to add your real link.`
    );
  }, []);

  const handleResumeClick = useCallback(() => {
    setToast(
      'Resume PDF not added yet. Place your file at /public/resume.pdf and set resumeUrl in src/data/portfolioData.js.'
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#050814] text-slate-100 flex flex-col transition-colors duration-300">
      <Navbar
        onResumeClick={handleResumeClick}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <Hero onPlaceholderClick={showPlaceholderToast} />
        <About />
        <Skills />
        <Projects onPlaceholderClick={showPlaceholderToast} />
        <Education />
        <Achievements />
        <Contact onPlaceholderClick={showPlaceholderToast} />
      </main>

      <Footer onPlaceholderClick={showPlaceholderToast} />

      {/* Placeholder Notification Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm glass-card border border-cyan-500/40 rounded-2xl p-4 shadow-2xl shadow-black/50 flex items-start gap-3"
        >
          <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed flex-1">
            {toast}
          </p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
