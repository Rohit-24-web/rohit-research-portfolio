import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import { ResearchPage } from './pages/ResearchPage';
import { NotePage } from './pages/NotePage';
import { NotFound } from './pages/NotFound';
import { useRouter } from './hooks/useRouter';

export const App: React.FC = () => {
  const { route, navigate } = useRouter();
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    if (route.kind !== 'home') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['projects', 'publications', 'notes', 'experience', 'contact'];

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const probeY = window.scrollY + 180;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [route.kind]);

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header route={route} activeSection={activeSection} onNavigate={navigate} />

      <main id="main-content">
        {route.kind === 'home' && <Home onNavigate={navigate} />}
        {route.kind === 'research' && <ResearchPage onNavigate={navigate} />}
        {route.kind === 'project' && route.slug && (
          <ProjectPage slug={route.slug} onNavigate={navigate} />
        )}
        {route.kind === 'note' && route.slug && (
          <NotePage slug={route.slug} onNavigate={navigate} />
        )}
        {route.kind === 'not-found' && <NotFound onNavigate={navigate} />}
      </main>

      <Footer />
    </div>
  );
};

export default App;
