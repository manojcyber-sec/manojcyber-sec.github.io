import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Download,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function ContactSection() {
  const prefersReduced = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#39ff88]/10 bg-[#070b09]/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title="Let’s connect on blue team opportunities"
              description="I am actively seeking an internship or entry-level blue team security analyst role. Feel free to reach out via email or LinkedIn."
            />

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: 0.08 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#39ff88] px-5 py-3 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d] glow-box-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send an Email
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[#39ff88]/30 bg-[#0c1410] px-5 py-3 font-mono text-xs font-medium text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                <Download className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, delay: 0.12 }}
            className="min-w-0 space-y-3 lg:col-span-6"
          >
            {/* Email Card with Copy button */}
            <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5 overflow-hidden">
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-wider text-[#8fb89f] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block break-all font-mono text-[13px] text-[#d7ffe6] transition hover:text-[#39ff88] sm:truncate sm:text-sm sm:break-normal"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#39ff88]/25 bg-[#050807] px-3 py-1.5 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#39ff88]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card group flex items-center justify-between gap-3 overflow-hidden rounded-2xl p-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <LinkedinIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-wider text-[#8fb89f] uppercase">
                    LinkedIn
                  </p>
                  <p className="truncate font-mono text-sm text-[#d7ffe6] transition group-hover:text-[#39ff88]">
                    linkedin.com/in/manojkumarbadige
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#8fb89f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39ff88]"
                aria-hidden="true"
              />
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card group flex items-center justify-between gap-3 overflow-hidden rounded-2xl p-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <GithubIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-wider text-[#8fb89f] uppercase">
                    GitHub
                  </p>
                  <p className="truncate font-mono text-sm text-[#d7ffe6] transition group-hover:text-[#39ff88]">
                    github.com/manojcyber-sec
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#8fb89f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39ff88]"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
