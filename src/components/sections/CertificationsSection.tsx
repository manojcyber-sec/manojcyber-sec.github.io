import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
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
            <motion.article
              key={cert.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: prefersReduced ? 0 : idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`surface-card flex flex-col justify-between rounded-2xl p-5 ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-1 border-[#39ff88]/28' : ''
              }`}
            >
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
