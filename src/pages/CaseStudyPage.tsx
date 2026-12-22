import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { GithubIcon } from '../components/ui/BrandIcons';
import { PageHeader } from '../components/ui/PageHeader';
import { AttackReplay } from '../components/ui/AttackReplay';
import { SpotlightCard } from '../components/ui/SpotlightCard';

interface CaseStudyPageProps {
  externalReplayTrigger?: number;
}

export function CaseStudyPage({ externalReplayTrigger = 0 }: CaseStudyPageProps) {
  const project = PROJECTS.find((p) => p.featured);

  if (!project || !project.caseStudy) {
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <PageHeader
        index="03 / CS"
        eyebrow="Featured Case Study"
        title={project.title}
        description={project.summary}
        backTo={{ path: '/projects', label: 'Back to all projects' }}
      />

      {/* Metadata Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#39ff88]/18 bg-[#0c1410] px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39ff88]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            {project.status}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8fb89f]">
            <Calendar className="h-3.5 w-3.5 text-[#39ff88]/80" aria-hidden="true" />
            {project.period}
          </span>
        </div>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-xl bg-[#39ff88] px-4 py-2 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
          >
            <GithubIcon className="h-4 w-4" />
            View Source Code
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="mt-10 space-y-10">
        {/* Stack */}
        <div>
          <h2 className="mb-3 font-mono text-xs tracking-wider text-[#39ff88] uppercase">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#39ff88]/22 bg-[#0c1410] px-3 py-1.5 font-mono text-xs text-[#d7ffe6]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Problem & Key Capabilities */}
        <div className="grid gap-6 md:grid-cols-12">
          <SpotlightCard className="p-6 md:col-span-5">
            <h2 className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">
              Why I Built It
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#8fb89f]">
              {project.caseStudy.problem}
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-6 md:col-span-7">
            <h2 className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">
              Core Capabilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-[1.6] text-[#d7ffe6]/90">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39ff88]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        {/* Workflow Pipeline */}
        <div>
          <h2 className="mb-4 font-display text-2xl font-bold tracking-tight text-[#d7ffe6]">
            Workflow Architecture
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.caseStudy.pipeline.map((stage) => (
              <SpotlightCard key={stage.step} className="p-5">
                <span className="font-mono text-xs font-semibold text-[#39ff88]">
                  {stage.step}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold leading-[1.3] text-[#d7ffe6]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#8fb89f]">{stage.detail}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Interactive Packet-Flow Simulation */}
        <div>
          <h2 className="mb-4 font-display text-2xl font-bold tracking-tight text-[#d7ffe6]">
            Interactive Walkthrough
          </h2>
          <AttackReplay externalTrigger={externalReplayTrigger} />
        </div>

        {/* Outcome */}
        <SpotlightCard className="p-6 sm:p-7">
          <h2 className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">Outcome</h2>
          <p className="mt-2.5 max-w-3xl text-[15px] leading-[1.7] text-[#d7ffe6]/90 sm:text-base">
            {project.caseStudy.outcome}
          </p>
        </SpotlightCard>

        {/* Bottom Navigation */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#39ff88]/12 pt-8 sm:flex-row sm:items-center">
          <Link
            to="/projects"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#39ff88]/25 bg-[#0c1410] px-4 py-2.5 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88]/55 hover:text-[#39ff88]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Projects
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-5 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
          >
            Discuss This Project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
