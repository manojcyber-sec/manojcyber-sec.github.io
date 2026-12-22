import { motion } from 'framer-motion';
import { Server, Flag, Briefcase, Trophy, ArrowUpRight } from 'lucide-react';
import { TRAINING_ITEMS } from '../../data/portfolio';
import { GithubIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const CATEGORY_ICONS = {
  Lab: Server,
  Platform: Flag,
  Internship: Briefcase,
  Hackathon: Trophy,
} as const;

export function TrainingSection() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="training"
      className="relative border-y border-[#39ff88]/10 bg-[#070b09]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                index="04"
                eyebrow="Training & Practice"
                title="Hands-on labs & programs"
                description="Building practical muscle memory across virtualized endpoints, SIEM log analysis, structured paths, and team hackathons."
              />
            </div>
          </div>

          <div className="relative lg:col-span-8">
            {/* Vertical timeline line */}
            <div
              aria-hidden="true"
              className="absolute left-5 top-3 bottom-3 hidden w-px bg-gradient-to-b from-[#39ff88]/40 via-[#39ff88]/20 to-transparent sm:block"
            />

            <div className="space-y-5">
              {TRAINING_ITEMS.map((item, idx) => {
                const Icon = CATEGORY_ICONS[item.category];
                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.42,
                      delay: prefersReduced ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative sm:pl-14"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#39ff88]/30 bg-[#0c1410] text-[#39ff88] sm:absolute sm:left-0 sm:top-5 sm:flex"
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <SpotlightCard as="article" className="p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="mb-2 flex items-center gap-2 sm:hidden">
                            <Icon className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
                            <span className="font-mono text-[10px] tracking-wider text-[#39ff88] uppercase">
                              {item.category}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-semibold text-[#d7ffe6]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-[#8fb89f]">
                            {item.organization}
                            {item.period ? ` · ${item.period}` : ''}
                          </p>
                        </div>

                        <span className="rounded-full border border-[#39ff88]/25 bg-[#39ff88]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#39ff88]">
                          {item.status}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#d7ffe6]/85">
                        {item.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39ff88]/80"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>

                      {item.linkUrl && (
                        <div className="mt-4 pt-2">
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39ff88] transition hover:text-[#7affb0]"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            {item.linkLabel ?? 'View repository'}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
