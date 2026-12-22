import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BootSequence } from './components/ui/BootSequence';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TrainingSection } from './components/sections/TrainingSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ContactSection } from './components/sections/ContactSection';

function shouldShowBoot(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return sessionStorage.getItem('bm_boot_seen') !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [showBoot, setShowBoot] = useState<boolean>(shouldShowBoot);

  const handleBootComplete = useCallback(() => {
    setShowBoot(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050807] text-[#d7ffe6]">
        {showBoot && <BootSequence onComplete={handleBootComplete} />}

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <TrainingSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
