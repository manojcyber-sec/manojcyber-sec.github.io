import { useState } from 'react';
import { Mail, Phone, Download, Copy, Check, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../components/ui/BrandIcons';
import { PageHeader } from '../components/ui/PageHeader';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export function ContactPage() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
      <PageHeader
        index="05"
        eyebrow="Contact"
        title="Let’s connect on blue team opportunities"
        description="I am actively seeking an internship or entry-level blue team security analyst role. Email or LinkedIn are the fastest ways to reach me."
      />

      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left summary column */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#39ff88]/18 bg-[#0c1410] p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#39ff88]/28 bg-[#39ff88]/10 px-3 py-1 font-mono text-[11px] text-[#39ff88]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#39ff88] animate-status-pulse" />
              Open to Opportunities
            </div>

            <h2 className="mt-4 font-display text-xl font-bold text-[#d7ffe6]">
              Internship &amp; Entry-Level Roles
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#8fb89f]">
              Interested in SOC monitoring, log analysis, alert triage, incident response
              fundamentals, and application security teams.
            </p>

            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#8fb89f]">
              <MapPin className="h-3.5 w-3.5 text-[#39ff88]" aria-hidden="true" />
              {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-5 py-3 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d] glow-box-accent sm:flex-none"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Me
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#39ff88]/30 bg-[#0c1410] px-5 py-3 font-mono text-xs font-medium text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88] sm:flex-none"
            >
              <Mail className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
              Send Email
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#39ff88]/22 bg-[#0c1410] px-5 py-3 font-mono text-xs font-medium text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88] sm:w-auto"
            >
              <Download className="h-4 w-4 text-[#39ff88]" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right contact channels column */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {/* Email Card */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block break-all font-mono text-[13px] text-[#d7ffe6] transition hover:text-[#39ff88] sm:break-normal sm:truncate sm:text-sm"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-[#39ff88]/25 bg-[#050807] px-3.5 py-2 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                {copiedField === 'email' ? (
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
          </SpotlightCard>

          {/* Phone Card */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                    Mobile
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-0.5 block truncate font-mono text-[13px] text-[#d7ffe6] transition hover:text-[#39ff88] sm:text-sm"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copy mobile number"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-[#39ff88]/25 bg-[#050807] px-3.5 py-2 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                {copiedField === 'phone' ? (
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
          </SpotlightCard>

          {/* WhatsApp Card */}
          <SpotlightCard
            as="a"
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-[#39ff88]/28 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/30 bg-[#39ff88]/10 text-[#39ff88]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-[#39ff88] uppercase">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[13px] text-[#d7ffe6] transition group-hover:text-[#39ff88] sm:text-sm">
                    Message me directly · {PROFILE.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4.5 w-4.5 shrink-0 text-[#39ff88] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </SpotlightCard>

          {/* LinkedIn Card */}
          <SpotlightCard
            as="a"
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[13px] text-[#d7ffe6] transition group-hover:text-[#39ff88] sm:text-sm">
                    linkedin.com/in/manojkumarbadige
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4.5 w-4.5 shrink-0 text-[#8fb89f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39ff88]"
                aria-hidden="true"
              />
            </div>
          </SpotlightCard>

          {/* GitHub Card */}
          <SpotlightCard
            as="a"
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#39ff88]/25 bg-[#050807] text-[#39ff88]">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-wider text-[#8fb89f] uppercase">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[13px] text-[#d7ffe6] transition group-hover:text-[#39ff88] sm:text-sm">
                    github.com/manojcyber-sec
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4.5 w-4.5 shrink-0 text-[#8fb89f] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#39ff88]"
                aria-hidden="true"
              />
            </div>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}
