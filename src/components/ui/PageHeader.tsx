import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface PageHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  backTo?: {
    path: string;
    label: string;
  };
}

export function PageHeader({ index, eyebrow, title, description, backTo }: PageHeaderProps) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-[#39ff88]/12 pb-8 sm:pb-10"
    >
      {backTo && (
        <div className="mb-5">
          <Link
            to={backTo.path}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-[#8fb89f] transition hover:text-[#39ff88]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {backTo.label}
          </Link>
        </div>
      )}

      <div className="mb-3.5 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#39ff88] uppercase">
        <span className="rounded border border-[#39ff88]/25 bg-[#39ff88]/10 px-1.5 py-0.5 text-[11px]">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>

      <h1 className="max-w-3xl font-display text-[1.875rem] font-bold leading-[1.12] tracking-[-0.02em] text-[#d7ffe6] sm:text-[2.25rem] lg:text-[2.75rem]">
        {title}
      </h1>

      {description && (
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.68] text-[#8fb89f] sm:text-base">
          {description}
        </p>
      )}
    </motion.header>
  );
}
