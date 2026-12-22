import { ArrowUp, Mail, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#39ff88]/12 bg-[#050807]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/25 bg-[#0c1410] text-[#39ff88]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-[#d7ffe6]">
              {PROFILE.name}
            </p>
            <p className="font-mono text-xs text-[#8fb89f]">{PROFILE.role}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#39ff88]/18 bg-[#0c1410] px-3 py-2 font-mono text-xs text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
