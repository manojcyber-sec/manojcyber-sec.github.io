import { motion } from 'framer-motion';
import { GraduationCap, Target, Compass, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function AboutSection() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative side */}
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About"
              title="Defending systems through logs, context, and discipline"
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-[#d7ffe6]/90"
            >
              <p className="text-lg font-medium text-[#d7ffe6]">{PROFILE.bioLead}</p>
              <p className="text-[#8fb89f]">{PROFILE.bioBody}</p>
            </motion.div>

            {/* Core interest pills */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-8"
            >
              <p className="mb-3 font-mono text-[11px] tracking-wider text-[#39ff88] uppercase">
                Primary Defensive Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-[#39ff88]/20 bg-[#0c1410] px-3 py-1.5 font-mono text-xs text-[#d7ffe6]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Academic & Objective Dossier Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <SpotlightCard as="article" className="p-6">
              <div className="mb-5 flex items-center justify-between border-b border-[#39ff88]/12 pb-4">
                <span className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">
                  Analyst Dossier
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff88]/25 bg-[#39ff88]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#39ff88]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#39ff88]" />
                  Open to Roles
                </span>
              </div>

              <dl className="space-y-5">
                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-3">
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Education</dt>
                    {EDUCATION.map((edu) => (
                      <dd key={edu.id} className="space-y-0.5">
                        <p className="font-display text-sm font-semibold text-[#d7ffe6]">
                          {edu.institution}, {edu.location}
                        </p>
                        <p className="text-xs text-[#8fb89f]">{edu.credential}</p>
                        <p className="font-mono text-[11px] text-[#39ff88]">
                          {edu.period} · {edu.score}
                        </p>
                      </dd>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Track</dt>
                    <dd className="mt-0.5 text-sm text-[#d7ffe6]">
                      Blue Team Security Operations &amp; Application Security Fundamentals
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Seeking</dt>
                    <dd className="mt-0.5 text-sm text-[#d7ffe6]">
                      Internship or entry-level blue team security analyst role
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Location</dt>
                    <dd className="mt-0.5 text-sm text-[#d7ffe6]">{PROFILE.location}</dd>
                  </div>
                </div>
              </dl>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
