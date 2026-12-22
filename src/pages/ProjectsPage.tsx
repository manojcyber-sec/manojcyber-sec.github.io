import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
  Maximize2,
  Users,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GithubIcon } from '../components/ui/BrandIcons';
import { PageHeader } from '../components/ui/PageHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { ProjectModal } from '../components/ui/ProjectModal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type FilterStatus = 'All' | ProjectItem['status'];
const FILTERS: FilterStatus[] = ['All', 'Completed', 'Demonstration', 'In Progress'];

export function ProjectsPage() {
  const prefersReduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<FilterStatus>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featured = PROJECTS.find((p) => p.featured);
  const filtered = PROJECTS.filter((p) =>
    filter === 'All' ? !p.featured : p.status === filter
  );
  const showFeaturedBanner = filter === 'All' && featured;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <PageHeader
        index="03"
        eyebrow="Projects & Case Studies"
        title="Security tooling & defensive builds"
        description="Practical projects built to detect suspicious activity, enrich indicators, and support structured incident response."
      />

      {/* Filter Bar */}
      <div
        className="mt-8 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter projects by status"
      >
        {FILTERS.map((status) => {
          const active = filter === status;
          return (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(status)}
              className={`relative min-h-[38px] rounded-xl px-4 py-2 font-mono text-xs transition ${
                active
                  ? 'text-[#050807] font-semibold'
                  : 'border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] hover:border-[#39ff88]/40 hover:text-[#d7ffe6]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#39ff88]"
                />
              )}
              <span className="relative z-10">{status}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Case Study Spotlight */}
      {showFeaturedBanner && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38 }}
          className="mt-8"
        >
          <SpotlightCard className="border-[#39ff88]/30 p-6 sm:p-8 lg:p-9">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff88]/35 bg-[#39ff88]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#39ff88]">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    Featured Case Study
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8fb89f]">
                    <Calendar className="h-3.5 w-3.5 text-[#39ff88]/80" aria-hidden="true" />
                    {featured.period}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold leading-[1.18] tracking-tight text-[#d7ffe6] sm:text-3xl">
                  {featured.title}
                </h2>

                <p className="mt-3 max-w-2xl text-[15px] leading-[1.68] text-[#8fb89f] sm:text-base">
                  {featured.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#39ff88]/22 bg-[#050807] px-2.5 py-1 font-mono text-xs text-[#39ff88]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <Link
                  to="/projects/soc-analyst-assistant"
                  className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-5 py-3 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
                >
                  Open Full Case Study
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#39ff88]/25 bg-[#050807] px-5 py-3 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88]/55 hover:text-[#39ff88]"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View on GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      )}

      {/* Project Grid */}
      <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => {
          const isInProgress = project.status === 'In Progress';
          return (
            <motion.div
              key={project.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: prefersReduced ? 0 : idx * 0.05 }}
              className="flex min-w-0"
            >
              <SpotlightCard as="article" className="flex h-full w-full flex-col p-6">
                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-wide uppercase ${
                        isInProgress
                          ? 'border-[#39ff88]/28 bg-[#39ff88]/10 text-[#39ff88]'
                          : 'border-[#39ff88]/18 bg-[#050807] text-[#8fb89f]'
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
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#050807] text-[#8fb89f] transition hover:border-[#39ff88] hover:text-[#39ff88]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-4 font-mono text-xs text-[#5e826c]">{project.period}</p>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-[1.3] text-[#d7ffe6] sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#8fb89f]">{project.summary}</p>

                  {project.roleNote && (
                    <div className="mt-4 rounded-xl border border-[#39ff88]/16 bg-[#050807]/85 p-3.5">
                      <p className="font-mono text-[11px] tracking-wider text-[#39ff88] uppercase">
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
                          className="rounded-md border border-[#39ff88]/15 bg-[#050807] px-2.5 py-1 font-mono text-[11px] text-[#d7ffe6]/85"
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
                          className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-[#39ff88] transition hover:text-[#7affb0]"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[#5e826c]">Repo upcoming</span>
                      )}

                      {project.featured ? (
                        <Link
                          to="/projects/soc-analyst-assistant"
                          className="inline-flex min-h-[36px] items-center gap-1 font-mono text-xs text-[#d7ffe6] transition hover:text-[#39ff88]"
                        >
                          Case Study
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[36px] items-center gap-1 font-mono text-xs text-[#8fb89f] transition hover:text-[#d7ffe6]"
                        >
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
