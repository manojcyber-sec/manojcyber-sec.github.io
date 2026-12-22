import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { NetworkCanvas } from '../ui/NetworkCanvas';
import { RadarShield } from '../ui/RadarShield';
import { TriageTerminal } from '../ui/TriageTerminal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function HeroSection() {
  const prefersReduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const panelY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 42]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 18]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Interactive network-node canvas background */}
      <NetworkCanvas />

      {/* Subtle radial vignette for crisp readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(57,255,136,0.06),transparent_55%),linear-gradient(to_bottom,rgba(5,8,7,0.35),rgba(5,8,7,0.75)_70%,#050807)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity & CTAs */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#39ff88]/25 bg-[#0c1410]/90 px-3.5 py-1.5 font-mono text-xs text-[#d7ffe6]"
            >
              <span className="h-2 w-2 rounded-full bg-[#39ff88] glow-dot-accent animate-status-pulse" />
              <span className="text-[#39ff88]">{PROFILE.role}</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#d7ffe6] sm:text-5xl lg:text-6xl"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#8fb89f] sm:text-lg"
            >
              Cybersecurity undergraduate focused on security monitoring, threat detection,
              log analysis, incident response, and application security fundamentals.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#8fb89f]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#39ff88]" aria-hidden="true" />
                {PROFILE.university}
              </span>
              <span className="hidden text-[#39ff88]/40 sm:inline" aria-hidden="true">
                /
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#39ff88] px-5 py-3 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d] glow-box-accent"
              >
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[#39ff88]/30 bg-[#0c1410]/90 px-5 py-3 font-mono text-xs font-medium text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                <Download className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-3 font-mono text-xs text-[#8fb89f] transition hover:border-[#39ff88]/30 hover:text-[#d7ffe6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </a>
            </motion.div>
          </motion.div>

          {/* Right column: Radar Shield + Typing Triage Terminal with subtle scroll depth */}
          <motion.div
            style={{ y: panelY }}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-4 lg:col-span-5"
          >
            <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-[#39ff88]/15 bg-[#0c1410]/78 px-4 py-3 backdrop-blur-sm">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#39ff88] uppercase">
                  Defensive Monitor
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[#d7ffe6]">
                  Event Log Triage Preview
                </p>
                <p className="mt-0.5 text-xs text-[#8fb89f]">
                  Windows Event IDs 4625 &amp; 4624
                </p>
              </div>
              <RadarShield className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
            </div>

            <TriageTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
