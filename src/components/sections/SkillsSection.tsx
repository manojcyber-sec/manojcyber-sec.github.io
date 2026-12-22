import { motion } from 'framer-motion';
import { Shield, Wrench, Radar, Lock, Network, Code2 } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const GROUP_ICONS: Record<string, typeof Shield> = {
  'sec-ops': Shield,
  tools: Wrench,
  'threat-intel': Radar,
  'app-sec': Lock,
  'systems-net': Network,
  programming: Code2,
};

export function SkillsSection() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-y border-[#39ff88]/10 bg-[#070b09]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="Technical skills & defensive toolkit"
          description="Organized by operational domain — no arbitrary percentage bars, only the areas I actively study and practice."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Shield;
            return (
              <motion.div
                key={group.id}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: prefersReduced ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex"
              >
                <SpotlightCard as="article" className="flex h-full w-full flex-col p-6">
                  <div className="flex h-full flex-col">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] tracking-widest text-[#5e826c] uppercase">
                        {group.code}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[#d7ffe6]">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#8fb89f]">
                      {group.description}
                    </p>

                    <ul
                      className="mt-5 flex flex-wrap gap-2 pt-1"
                      aria-label={`${group.title} skills`}
                    >
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-[#39ff88]/16 bg-[#050807]/90 px-2.5 py-1 font-mono text-[11.5px] text-[#d7ffe6]/92 transition hover:border-[#39ff88]/45 hover:text-[#39ff88]"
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
      </div>
    </section>
  );
}
