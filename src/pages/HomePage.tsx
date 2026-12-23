import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  User,
  Wrench,
  FolderGit2,
  Award,
  Layers,
  Calendar,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { NetworkCanvas } from '../components/ui/NetworkCanvas';
import { RadarShield } from '../components/ui/RadarShield';
import { TriageTerminal } from '../components/ui/TriageTerminal';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const DIRECTORY_LINKS = [
  {
    path: '/about',
    code: '01',
    title: 'About & Education',
    desc: 'Background, Alliance University B.Tech CSE (Cybersecurity), and defensive focus.',
    icon: User,
  },
  {
    path: '/skills',
    code: '02',
    title: 'Skills & Toolkit',
    desc: 'SOC operations, tools, threat intel, AppSec fundamentals, networking, and Python.',
    icon: Wrench,
  },
  {
    path: '/projects',
    code: '03',
    title: 'Projects & Case Study',
    desc: 'Live Fuztik storefront, 4 security projects, filters, role notes, and interactive attack-to-detection flow.',
    icon: FolderGit2,
  },
  {
    path: '/credentials',
    code: '04',
    title: 'Training & Certifications',
    desc: 'Home lab (soc-homelab), TryHackMe, IBM SkillsBuild, SIH 2025, and 7 certifications.',
    icon: Award,
  },
  {
    path: '/contact',
    code: '05',
    title: 'Contact & Resume',
    desc: 'Reach out for internships or entry-level blue team roles, or download my resume PDF.',
    icon: Mail,
  },
];

export function HomePage() {
  const prefersReduced = usePrefersReducedMotion();
  const featured = PROJECTS.find((p) => p.featured);

  return (
    <div className="relative">
      {/* Hero Band */}
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24">
        <NetworkCanvas />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(57,255,136,0.06),transparent_55%),linear-gradient(to_bottom,rgba(5,8,7,0.3),rgba(5,8,7,0.78)_72%,#050807)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <div className="flex min-w-0 flex-col items-center text-center lg:col-span-7">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#39ff88]/25 bg-[#0c1410]/90 px-3.5 py-1.5 font-mono text-xs text-[#d7ffe6]"
              >
                <span className="h-2 w-2 rounded-full bg-[#39ff88] glow-dot-accent animate-status-pulse" />
                <span className="text-[#39ff88]">{PROFILE.role}</span>
              </motion.div>

              {/* Large circular profile portrait centered directly above name */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="mb-7 flex items-center justify-center"
              >
                <div className="relative h-56 w-56 rounded-full p-1 ring-2 ring-[#39ff88]/30 shadow-[0_0_48px_-12px_rgba(57,255,136,0.42)] sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                  <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#39ff88]/45 bg-[#050807]">
                    <img
                      src={`${import.meta.env.BASE_URL}profile-avatar.webp`}
                      alt={PROFILE.name}
                      width={320}
                      height={320}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    style={{ right: '14.6%', bottom: '14.6%' }}
                    className="absolute h-4 w-4 translate-x-1/2 translate-y-1/2 rounded-full border-2 border-[#050807] bg-[#39ff88] glow-dot-accent sm:h-5 sm:w-5"
                  />
                </div>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[2.25rem] font-bold leading-[1.08] tracking-[-0.02em] text-[#d7ffe6] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]"
              >
                {PROFILE.name}
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.68] text-[#8fb89f] sm:text-lg sm:leading-[1.65]"
              >
                Cybersecurity undergraduate focused on security monitoring, threat detection,
                log analysis, incident response, and application security fundamentals.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-xs text-[#8fb89f]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#39ff88]" aria-hidden="true" />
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
                transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                <Link
                  to="/projects"
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#39ff88] px-5 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d] glow-box-accent"
                >
                  Explore Projects
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#39ff88]/30 bg-[#0c1410]/90 px-5 py-2.5 font-mono text-xs font-medium text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
                >
                  <Download className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
                  Download Resume
                </a>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/12 px-4 py-2.5 font-mono text-xs text-[#8fb89f] transition hover:border-[#39ff88]/35 hover:text-[#d7ffe6]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact
                </Link>
              </motion.div>
            </div>

            {/* Right column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-w-0 flex-col gap-4 lg:col-span-5"
            >
              <div className="flex w-full items-center justify-between gap-4 rounded-2xl border border-[#39ff88]/15 bg-[#0c1410]/80 px-5 py-3.5 backdrop-blur-sm">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-wider text-[#39ff88] uppercase">
                    Defensive Monitor
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-[#d7ffe6] sm:text-base">
                    Event Log Triage Preview
                  </p>
                  <p className="mt-0.5 text-xs text-[#8fb89f]">
                    Windows Event IDs 4625 &amp; 4624
                  </p>
                </div>
                <RadarShield className="h-20 w-20 shrink-0 sm:h-24 sm:w-24" />
              </div>

              <TriageTerminal />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Case Study Preview Band */}
      {featured && (
        <section className="border-t border-[#39ff88]/10 bg-[#070b09]/70 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SpotlightCard className="p-6 sm:p-8 lg:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff88]/35 bg-[#39ff88]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#39ff88]">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      Featured Case Study
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8fb89f]">
                      <Calendar className="h-3.5 w-3.5 text-[#39ff88]/80" aria-hidden="true" />
                      {featured.period}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold leading-[1.18] tracking-tight text-[#d7ffe6] sm:text-3xl">
                    {featured.title}
                  </h2>

                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.68] text-[#8fb89f] sm:text-base">
                    {featured.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#39ff88]/20 bg-[#050807] px-2.5 py-1 font-mono text-xs text-[#39ff88]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <Link
                    to="/projects/soc-analyst-assistant"
                    className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-5 py-3 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d] sm:w-auto lg:w-full"
                  >
                    Read Case Study &amp; Replay
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/projects"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#39ff88]/25 bg-[#050807] px-5 py-3 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88]/55 hover:text-[#39ff88] sm:w-auto lg:w-full"
                  >
                    View All {PROJECTS.length} Projects
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>
      )}

      {/* Multi-Page Directory Band */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">
                Explore Portfolio
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#d7ffe6] sm:text-3xl">
                Jump straight to a section
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#8fb89f]">
              Every section has its own dedicated page for fast, focused reading — or press{' '}
              <kbd className="rounded border border-[#39ff88]/25 bg-[#0c1410] px-1.5 py-0.5 font-mono text-[11px] text-[#39ff88]">
                Ctrl K
              </kbd>{' '}
              anywhere.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DIRECTORY_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="flex rounded-2xl focus-visible:outline-none">
                  <SpotlightCard className="flex h-full w-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39ff88]/22 bg-[#050807] text-[#39ff88]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs text-[#5e826c]">{item.code}</span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold leading-[1.3] text-[#d7ffe6]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.6] text-[#8fb89f]">{item.desc}</p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-[#39ff88]">
                      Open page
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </SpotlightCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
