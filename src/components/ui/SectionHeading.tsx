import { motion } from 'framer-motion';
import { DecryptText } from './DecryptText';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#39ff88] uppercase ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="rounded border border-[#39ff88]/25 bg-[#39ff88]/10 px-1.5 py-0.5 text-[11px]">
          {index}
        </span>
        <span>{eyebrow}</span>
      </div>

      <DecryptText
        text={title}
        as="h2"
        className="font-display text-3xl font-bold tracking-tight text-[#d7ffe6] sm:text-4xl"
      />

      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#8fb89f]">{description}</p>
      )}
    </motion.div>
  );
}
