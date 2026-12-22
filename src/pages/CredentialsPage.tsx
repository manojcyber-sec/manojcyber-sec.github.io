import { motion } from 'framer-motion';
import { Award, Briefcase, Flag, Server, Trophy, ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS, TRAINING_ITEMS } from '../data/portfolio';
import { GithubIcon } from '../components/ui/BrandIcons';
import { PageHeader } from '../components/ui/PageHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CATEGORY_ICONS = {
  Lab: Server,
  Platform: Flag,
  Internship: Briefcase,
  Hackathon: Trophy,
} as const;

export function CredentialsPage() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <PageHeader
        index="04"
        eyebrow="Training & Certifications"
        title="Hands-on practice & verified credentials"
        description="Home lab telemetry practice, structured learning paths, virtual internship, hackathon participation, and completed certifications."
      />

      {/* Training Section */}
      <section className="mt-10 sm:mt-12" aria-labelledby="training-heading">
        <div className="mb-6">
          <p className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">Part A</p>
          <h2
            id="training-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#d7ffe6] sm:text-3xl"
          >
            Training, Labs &amp; Programs
          </h2>
        </div>

        <div className="relative space-y-5">
          <div
            aria-hidden="true"
            className="absolute left-5 top-3 bottom-3 hidden w-px bg-gradient-to-b from-[#39ff88]/40 via-[#39ff88]/20 to-transparent sm:block"
          />

          {TRAINING_ITEMS.map((item, idx) => {
            const Icon = CATEGORY_ICONS[item.category];
            return (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.34, delay: prefersReduced ? 0 : idx * 0.05 }}
                className="relative sm:pl-14"
              >
                <span
                  aria-hidden="true"
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#39ff88]/30 bg-[#0c1410] text-[#39ff88] sm:absolute sm:left-0 sm:top-5 sm:flex"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <SpotlightCard as="article" className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="mb-2 flex items-center gap-2 sm:hidden">
                        <Icon className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
                        <span className="font-mono text-[11px] tracking-wider text-[#39ff88] uppercase">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-[1.3] text-[#d7ffe6] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#8fb89f]">
                        {item.organization}
                        {item.period ? ` · ${item.period}` : ''}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full border border-[#39ff88]/25 bg-[#39ff88]/10 px-3 py-1 font-mono text-[11px] text-[#39ff88]">
                      {item.status}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-[15px] leading-[1.6] text-[#d7ffe6]/85">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39ff88]/80"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {item.linkUrl && (
                    <div className="mt-4 pt-1">
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 font-mono text-xs text-[#39ff88] transition hover:text-[#7affb0]"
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
      </section>

      {/* Certifications Section */}
      <section className="mt-16 border-t border-[#39ff88]/12 pt-12 sm:pt-16" aria-labelledby="certs-heading">
        <div className="mb-6">
          <p className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">Part B</p>
          <h2
            id="certs-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#d7ffe6] sm:text-3xl"
          >
            Certifications
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.34, delay: prefersReduced ? 0 : idx * 0.04 }}
              className="flex min-w-0"
            >
              <SpotlightCard
                as="article"
                className={`flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
                  idx === 0 ? 'border-[#39ff88]/30' : ''
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                        {cert.issuer}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-semibold leading-[1.4] text-[#d7ffe6] sm:text-[17px]">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="mt-5 border-t border-[#39ff88]/10 pt-3 font-mono text-xs text-[#39ff88]/90">
                    {cert.focus}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
