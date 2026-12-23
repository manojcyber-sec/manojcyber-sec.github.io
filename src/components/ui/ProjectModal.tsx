import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Clock, Users, CheckCircle2, Globe } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import { GithubIcon } from './BrandIcons';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020403]/82 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#39ff88]/28 bg-[#0c1410] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#39ff88]/28 bg-[#39ff88]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-[#39ff88] uppercase">
                  {project.status === 'Live' ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#39ff88] animate-status-pulse" />
                  ) : project.status === 'In Progress' ? (
                    <Clock className="h-3 w-3" aria-hidden="true" />
                  ) : project.status === 'Demonstration' ? (
                    <Users className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  )}
                  {project.status}
                </span>
                <span className="font-mono text-[11px] text-[#8fb89f]">{project.period}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#050807] text-[#8fb89f] transition hover:border-[#39ff88]/40 hover:text-[#39ff88]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 font-mono text-[11px] text-[#5e826c]">{project.category}</p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold leading-tight text-[#d7ffe6]"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#d7ffe6]/90">{project.summary}</p>

            {project.roleNote && (
              <div className="mt-4 rounded-xl border border-[#39ff88]/22 bg-[#050807]/85 p-4">
                <p className="font-mono text-[10px] tracking-wider text-[#39ff88] uppercase">
                  My Primary Contribution
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#d7ffe6]/90">
                  {project.roleNote}
                </p>
              </div>
            )}

            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                Key Implementation Details
              </p>
              <ul className="space-y-2 text-sm leading-relaxed text-[#8fb89f]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#39ff88]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#39ff88]/18 bg-[#050807] px-2.5 py-1 font-mono text-xs text-[#39ff88]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#39ff88]/12 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#39ff88] px-4 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    Open Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs transition ${
                      project.liveUrl
                        ? 'border border-[#39ff88]/28 bg-[#050807] font-medium text-[#d7ffe6] hover:border-[#39ff88] hover:text-[#39ff88]'
                        : 'bg-[#39ff88] font-semibold text-[#050807] hover:bg-[#5cff9d]'
                    }`}
                  >
                    <GithubIcon className="h-4 w-4" />
                    Open Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  !project.liveUrl && (
                    <span className="font-mono text-xs text-[#5e826c]">
                      Repository link not yet published
                    </span>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs text-[#8fb89f] transition hover:border-[#39ff88]/30 hover:text-[#d7ffe6]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
