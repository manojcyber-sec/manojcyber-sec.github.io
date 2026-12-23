import { Link } from 'react-router-dom';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../ui/BrandIcons';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-[#39ff88]/12 bg-[#050807]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#39ff88]/25 bg-[#0c1410] text-[#39ff88]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#d7ffe6]">
                {PROFILE.name}
              </p>
              <p className="font-mono text-xs text-[#8fb89f]">{PROFILE.role}</p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="font-mono text-xs text-[#8fb89f] transition hover:text-[#39ff88]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Call mobile number"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#39ff88]/18 bg-[#0c1410] text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
