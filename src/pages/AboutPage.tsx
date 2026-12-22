import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Compass, Target, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { PageHeader } from '../components/ui/PageHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <PageHeader
        index="01"
        eyebrow="About & Education"
        title="Defending systems through logs, context, and discipline"
        description="Background, academic path, and the defensive domains I focus on as a B.Tech CSE (Cybersecurity) student."
      />

      <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Main narrative column */}
        <div className="min-w-0 space-y-10 lg:col-span-7">
          <div className="max-w-3xl space-y-4">
            <p className="text-lg font-medium leading-[1.6] text-[#d7ffe6] sm:text-xl">
              {PROFILE.bioLead}
            </p>
            <p className="text-[15px] leading-[1.7] text-[#8fb89f] sm:text-base">
              {PROFILE.bioBody}
            </p>
          </div>

          {/* Primary Defensive Focus */}
          <div>
            <h2 className="mb-3.5 font-mono text-xs tracking-wider text-[#39ff88] uppercase">
              Primary Defensive Focus
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-lg border border-[#39ff88]/22 bg-[#0c1410] px-3.5 py-2 font-mono text-xs text-[#d7ffe6]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <h2 className="mb-5 font-display text-2xl font-bold tracking-tight text-[#d7ffe6]">
              Education
            </h2>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <SpotlightCard key={edu.id} as="article" className="p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-lg font-semibold leading-[1.3] text-[#d7ffe6]">
                          {edu.institution}
                        </h3>
                        <span className="font-mono text-xs text-[#39ff88]">{edu.period}</span>
                      </div>
                      <p className="mt-1 text-sm text-[#8fb89f]">{edu.location}</p>
                      <p className="mt-2 text-[15px] text-[#d7ffe6]/92">{edu.credential}</p>
                      <p className="mt-1.5 inline-block rounded-md border border-[#39ff88]/20 bg-[#050807] px-2.5 py-1 font-mono text-xs text-[#39ff88]">
                        {edu.score}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        {/* Side Dossier Card */}
        <aside aria-label="Analyst profile dossier" className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <SpotlightCard className="p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#39ff88]/12 pb-4">
                <span className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">
                  Analyst Dossier
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff88]/25 bg-[#39ff88]/10 px-2.5 py-1 font-mono text-[11px] text-[#39ff88]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#39ff88]" />
                  Open to Roles
                </span>
              </div>

              <dl className="space-y-5">
                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Track</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[#d7ffe6]">
                      Blue Team Security Operations &amp; Application Security Fundamentals
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Seeking</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[#d7ffe6]">
                      Internship or entry-level blue team security analyst role
                    </dd>
                  </div>
                </div>

                <div className="flex gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#050807] text-[#39ff88]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] text-[#8fb89f] uppercase">Location</dt>
                    <dd className="mt-0.5 text-sm text-[#d7ffe6]">{PROFILE.location}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-col gap-2.5 border-t border-[#39ff88]/12 pt-5 sm:flex-row">
                <Link
                  to="/skills"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-4 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
                >
                  View Skills
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#39ff88]/25 bg-[#050807] px-4 py-2.5 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88]/55 hover:text-[#39ff88]"
                >
                  Projects
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </aside>
      </div>
    </div>
  );
}
