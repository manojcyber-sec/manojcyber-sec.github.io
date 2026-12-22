import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/ui/CommandPalette';
import { ScrollToTop } from './components/ui/ScrollToTop';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TrainingSection } from './components/sections/TrainingSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';

export default function App() {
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
    const target = document.getElementById('attack-simulation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      setReplayTrigger((count) => count + 1);
    }, 350);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050807] text-[#d7ffe6]">
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection externalReplayTrigger={replayTrigger} />
          <TrainingSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />

        <ScrollToTop />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onReplaySimulation={handleReplaySimulation}
        />
      </div>
    </MotionConfig>
  );
}
