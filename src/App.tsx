import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { PageTransition } from './components/layout/PageTransition';
import { ScrollManager } from './components/layout/ScrollManager';
import { CommandPalette } from './components/ui/CommandPalette';
import { ScrollToTop } from './components/ui/ScrollToTop';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const SkillsPage = lazy(() =>
  import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const CredentialsPage = lazy(() =>
  import('./pages/CredentialsPage').then((m) => ({ default: m.CredentialsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div
      className="flex min-h-[calc(100svh-12rem)] items-center justify-center px-4 pt-24"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="flex items-center gap-2.5 font-mono text-xs text-[#8fb89f]">
        <span className="h-2 w-2 rounded-full bg-[#39ff88] animate-status-pulse" />
        Loading page...
      </div>
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleReplaySimulation = useCallback(() => {
    const targetPath = '/projects/soc-analyst-assistant';
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
    window.setTimeout(() => {
      document
        .getElementById('attack-simulation')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setReplayTrigger((count) => count + 1);
    }, 360);
  }, [location.pathname, navigate]);

  return (
    <div className="flex min-h-screen flex-col bg-[#050807] text-[#d7ffe6]">
      <ScrollManager />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <AboutPage />
                  </PageTransition>
                }
              />
              <Route
                path="/skills"
                element={
                  <PageTransition>
                    <SkillsPage />
                  </PageTransition>
                }
              />
              <Route
                path="/projects"
                element={
                  <PageTransition>
                    <ProjectsPage />
                  </PageTransition>
                }
              />
              <Route
                path="/projects/soc-analyst-assistant"
                element={
                  <PageTransition>
                    <CaseStudyPage externalReplayTrigger={replayTrigger} />
                  </PageTransition>
                }
              />
              <Route
                path="/credentials"
                element={
                  <PageTransition>
                    <CredentialsPage />
                  </PageTransition>
                }
              />
              <Route
                path="/contact"
                element={
                  <PageTransition>
                    <ContactPage />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <NotFoundPage />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer />
      <ScrollToTop />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onReplaySimulation={handleReplaySimulation}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <AppShell />
      </HashRouter>
    </MotionConfig>
  );
}
