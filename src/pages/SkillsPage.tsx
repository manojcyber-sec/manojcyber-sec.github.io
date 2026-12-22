import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Wrench, Radar, Lock, Network, Code2, ArrowRight } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { PageHeader } from '../components/ui/PageHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const GROUP_ICONS: Record<string, typeof Shield> = {
  'sec-ops': Shield,
  tools: Wrench,
  'threat-intel': Radar,
  'app-sec': Lock,
  'systems-net': Network,
  programming: Code2,
};

export function SkillsPage() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <PageHeader
        index="02"
        eyebrow="Capabilities"
        title="Technical skills & defensive toolkit"
        description="Organized honestly by operational domain — no arbitrary percentage bars, only the areas I actively study and practice."
      />

      <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {SKILL_GROUPS.map((group, idx) => {
          const Icon = GROUP_ICONS[group.id] ?? Shield;
          return (
            <motion.div
              key={group.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.36,
                delay: prefersReduced ? 0 : idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex min-w-0"
            >
              <SpotlightCard as="article" className="flex h-full w-full flex-col p-6">
                <div className="flex h-full flex-col">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tracking-widest text-[#5e826c] uppercase">
                      {group.code}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-semibold leading-[1.3] text-[#d7ffe6] sm:text-xl">
                    {group.title}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.6] text-[#8fb89f]">
                    {group.description}
                  </p>

                  <ul
                    className="mt-5 flex flex-wrap gap-2 pt-1"
                    aria-label={`${group.title} skills`}
                  >
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-[#39ff88]/16 bg-[#050807]/90 px-2.5 py-1.5 font-mono text-xs text-[#d7ffe6]/92 transition hover:border-[#39ff88]/45 hover:text-[#39ff88]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      {/* Footer CTA strip */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#39ff88]/15 bg-[#0c1410] p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#d7ffe6] sm:text-xl">
            See these skills applied in practice
          </h2>
          <p className="mt-1 text-sm text-[#8fb89f]">
            Explore my security tooling projects or browse home lab and TryHackMe training.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#39ff88] px-4 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
          >
            Projects
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/credentials"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#39ff88]/25 bg-[#050807] px-4 py-2.5 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88]/55 hover:text-[#39ff88]"
          >
            Credentials
          </Link>
        </div>
      </div>
    </div>
  );
}
