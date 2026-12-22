import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  Clock,
  CheckCircle2,
  Users,
  Calendar,
  Maximize2,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { GithubIcon } from '../ui/BrandIcons';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { AttackReplay } from '../ui/AttackReplay';
import { ProjectModal } from '../ui/ProjectModal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ProjectsSectionProps {
  externalReplayTrigger?: number;
}

export function ProjectsSection({ externalReplayTrigger = 0 }: ProjectsSectionProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Security tooling & case studies"
          description="Practical projects built to detect suspicious activity, enrich alerts, and automate defensive triage workflows."
        />

        {/* Featured Project Case Study */}
        {featured && featured.caseStudy && (
          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 overflow-hidden rounded-3xl border border-[#39ff88]/28 bg-[#0c1410] shadow-[0_0_50px_-24px_rgba(57,255,136,0.28)]"
          >
            {/* Top accent rail */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#39ff88]/15 bg-[#070d0a] px-6 py-3.5 sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff88]/35 bg-[#39ff88]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#39ff88]">
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  Featured Case Study
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8fb89f]">
                  <Calendar className="h-3 w-3 text-[#39ff88]/80" aria-hidden="true" />
                  {featured.period}
                </span>
              </div>

              {featured.githubUrl && (
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39ff88] transition hover:text-[#7affb0]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  View Source
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="space-y-8 p-6 sm:p-8 lg:p-10">
              {/* Header & Problem Statement */}
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#d7ffe6] sm:text-3xl">
                    {featured.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#d7ffe6]/90">
                    {featured.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#39ff88]/22 bg-[#050807] px-3 py-1 font-mono text-xs text-[#39ff88]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#39ff88]/14 bg-[#050807]/80 p-5 lg:col-span-5">
                  <p className="font-mono text-[11px] tracking-wider text-[#39ff88] uppercase">
                    Why I Built It
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#8fb89f]">
                    {featured.caseStudy.problem}
                  </p>
                </div>
              </div>

              {/* 4-Step Pipeline */}
              <div>
                <p className="mb-4 font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                  Workflow Architecture
                </p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {featured.caseStudy.pipeline.map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-xl border border-[#39ff88]/14 bg-[#050807]/70 p-4 transition hover:border-[#39ff88]/30"
                    >
                      <span className="font-mono text-xs font-semibold text-[#39ff88]">
                        {stage.step}
                      </span>
                      <h4 className="mt-1.5 font-display text-sm font-semibold text-[#d7ffe6]">
                        {stage.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#8fb89f]">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive SVG Attack to Detection Replay */}
              <AttackReplay externalTrigger={externalReplayTrigger} />

              {/* Outcome footer */}
              <div className="flex flex-col justify-between gap-4 border-t border-[#39ff88]/12 pt-5 sm:flex-row sm:items-center">
                <p className="max-w-2xl text-sm text-[#8fb89f]">
                  <span className="mr-2 font-mono text-xs text-[#39ff88] uppercase">Summary:</span>
                  {featured.caseStudy.outcome}
                </p>
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-4 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Projects Grid with Spotlight Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondary.map((project, idx) => {
            const isInProgress = project.status === 'In Progress';
            return (
              <motion.div
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.44,
                  delay: prefersReduced ? 0 : idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex"
              >
                <SpotlightCard as="article" className="flex h-full w-full flex-col p-6">
                  <div className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wide uppercase ${
                          isInProgress
                            ? 'border-[#39ff88]/25 bg-[#39ff88]/10 text-[#39ff88]'
                            : 'border-[#39ff88]/20 bg-[#050807] text-[#8fb89f]'
                        }`}
                      >
                        {isInProgress ? (
                          <Clock className="h-3 w-3" aria-hidden="true" />
                        ) : project.status === 'Demonstration' ? (
                          <Users className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        )}
                        {project.status}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect details for ${project.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#050807] text-[#8fb89f] transition hover:border-[#39ff88] hover:text-[#39ff88]"
                        title="Inspect project details"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#5e826c]">
                      <span>{project.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#d7ffe6]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#8fb89f]">
                      {project.summary}
                    </p>

                    {project.roleNote && (
                      <div className="mt-4 rounded-xl border border-[#39ff88]/16 bg-[#050807]/85 p-3">
                        <p className="font-mono text-[10px] tracking-wider text-[#39ff88] uppercase">
                          My Contribution
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#d7ffe6]/90">
                          {project.roleNote}
                        </p>
                      </div>
                    )}

                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#39ff88]/15 bg-[#050807] px-2 py-0.5 font-mono text-[11px] text-[#d7ffe6]/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#39ff88]/10 pt-4">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#39ff88] transition hover:text-[#7affb0]"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-[#5e826c]">
                            Repo upcoming
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#8fb89f] transition hover:text-[#d7ffe6]"
                        >
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
