import { useEffect, useState } from 'react';
import { Header, type SectionId } from './components/Header';
import { Banner } from './components/Banner';
import { Footer } from './components/Footer';
import { RatiosSection } from './components/sections/RatiosSection';
import { IdentitiesSection } from './components/sections/IdentitiesSection';
import { NotableAnglesSection } from './components/sections/NotableAnglesSection';
import { ReductionSection } from './components/sections/ReductionSection';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('lamatemateca-theme');
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('razones');

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('lamatemateca-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions in embedded iframes
    }
  }, [darkMode]);

  const handleSelectSection = (sec: SectionId) => {
    setActiveSection(sec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#1c1917] dark:bg-[#0e1117] dark:text-[#f3f0ea] transition-colors duration-300">
      <Header
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-8 space-y-8">
        <Banner
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        <section aria-live="polite">
          {activeSection === 'razones' && <RatiosSection />}
          {activeSection === 'relaciones' && <IdentitiesSection />}
          {activeSection === 'notables' && <NotableAnglesSection />}
          {activeSection === 'reduccion' && <ReductionSection />}
        </section>
      </main>

      <Footer />
    </div>
  );
}
