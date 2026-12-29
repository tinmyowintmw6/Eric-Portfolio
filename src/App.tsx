import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Blog from './components/Blog';
import Contact from './components/Contact';
import { PROFILE, RESUME_URL } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('theme_preference');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [activeSection, setActiveSection] = useState<string>('about');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      try {
        localStorage.setItem('theme_preference', 'dark');
      } catch {
        // Ignore storage errors
      }
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('theme_preference', 'light');
      } catch {
        // Ignore storage errors
      }
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ['about', 'projects', 'techstack', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        activeSection={activeSection}
      />

      <main>
        <Hero
          onExploreProjects={() => {
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <Projects />
        <TechStack />
        <Blog />
        <Contact />
      </main>

      <footer className="py-10 bg-[var(--bg-primary)] border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div>
            <span className="font-serif font-bold text-[#006341] dark:text-[#00b377]">
              {PROFILE.fullName} ({PROFILE.nickname})
            </span>
            <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="#projects" className="hover:text-[#006341] dark:hover:text-[#00b377] transition-colors">
              Projects
            </a>
            <a href="#techstack" className="hover:text-[#006341] dark:hover:text-[#00b377] transition-colors">
              Tech Stack
            </a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer" className="hover:text-[#006341] dark:hover:text-[#00b377] transition-colors">
              Resume PDF
            </a>
            <a href="#contact" className="hover:text-[#006341] dark:hover:text-[#00b377] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-11 h-11 rounded-lg bg-[#006341] text-white hover:bg-[#007a50] shadow-lg flex items-center justify-center transition-colors cursor-pointer z-40"
          aria-label="Scroll to top"
        >
          <ChevronUp size={18} />
        </button>
      )}
    </div>
  );
}
