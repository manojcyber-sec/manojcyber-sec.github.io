import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, ShieldCheck, Download, Search } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#39ff88]/15 bg-[#050807]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#050807]/60 backdrop-blur-sm'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#39ff88] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#050807]"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 transition hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#39ff88]/30 bg-[#0c1410] text-[#39ff88] transition group-hover:border-[#39ff88]/60">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-[#d7ffe6]">
              Manoj Kumar
            </span>
            <span className="font-mono text-[10px] text-[#39ff88]">{PROFILE.shortHandle}</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.filter((item) => item.id !== 'hero').map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-lg px-3 py-2 font-mono text-xs transition ${
                  isActive
                    ? 'text-[#39ff88]'
                    : 'text-[#8fb89f] hover:text-[#d7ffe6]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#39ff88]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#39ff88]/20 bg-[#0c1410] px-2.5 font-mono text-[11px] text-[#8fb89f] transition hover:border-[#39ff88]/45 hover:text-[#d7ffe6]"
          >
            <Search className="h-3.5 w-3.5 text-[#39ff88]" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-white/10 bg-[#050807] px-1.5 py-0.5 text-[10px] text-[#5e826c] md:inline">
              Ctrl K
            </kbd>
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-[#39ff88]/35 bg-[#39ff88]/10 px-3.5 font-mono text-xs font-medium text-[#39ff88] transition hover:border-[#39ff88] hover:bg-[#39ff88]/18 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#39ff88]/20 bg-[#0c1410] text-[#d7ffe6] transition hover:border-[#39ff88]/50 hover:text-[#39ff88] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
        className="h-[2px] origin-left bg-[#39ff88]/90"
      />

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-[#39ff88]/15 bg-[#050807]/98 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-mono text-sm transition ${
                      isActive
                        ? 'border border-[#39ff88]/30 bg-[#39ff88]/10 text-[#39ff88]'
                        : 'border border-transparent text-[#d7ffe6]/90 hover:bg-[#0c1410]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] text-[#5e826c]">{item.shortCode}</span>
                  </a>
                );
              })}

              <div className="pt-3">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#39ff88] px-4 py-3 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
