import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function CertificationsSection() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Certifications"
          description="Completed courses and certifications spanning cybersecurity operations, identity and cloud fundamentals, and core computer science."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: prefersReduced ? 0 : idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex ${idx === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <SpotlightCard
                as="article"
                className={`flex h-full w-full flex-col justify-between p-5 ${
                  idx === 0 ? 'border-[#39ff88]/28' : ''
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-[#8fb89f] uppercase">
                        {cert.issuer}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[#d7ffe6]">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="mt-4 border-t border-[#39ff88]/10 pt-3 font-mono text-[11px] text-[#39ff88]/90">
                    {cert.focus}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
