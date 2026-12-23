import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Copy,
  Check,
  Download,
  ExternalLink,
  Play,
  CornerDownLeft,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE, PROJECTS, TRAINING_ITEMS } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface CommandItem {
  id: string;
  group: 'Pages' | 'Projects' | 'Actions';
  label: string;
  hint?: string;
  icon: typeof ArrowRight;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onReplaySimulation: () => void;
}

export function CommandPalette({ open, onClose, onReplaySimulation }: CommandPaletteProps) {
  const prefersReduced = usePrefersReducedMotion();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: CommandItem[] = useMemo(() => {
    const pageItems: CommandItem[] = [
      ...NAV_ITEMS.map((nav) => ({
        id: `page-${nav.id}`,
        group: 'Pages' as const,
        label: `Go to ${nav.label}`,
        hint: nav.path,
        icon: ArrowRight,
        action: () => {
          navigate(nav.path);
          onClose();
        },
      })),
      {
        id: 'page-case-study',
        group: 'Pages',
        label: 'Open SOC Analyst Assistant Case Study',
        hint: '/projects/...',
        icon: ArrowRight,
        action: () => {
          navigate('/projects/soc-analyst-assistant');
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.filter((p) => p.githubUrl).map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      label: proj.title,
      hint: 'GitHub',
      icon: ExternalLink,
      action: () => {
        window.open(proj.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const homelab = TRAINING_ITEMS.find((t) => t.linkUrl);
    if (homelab?.linkUrl) {
      projectItems.push({
        id: 'lab-soc-homelab',
        group: 'Projects',
        label: 'Blue Team Home Lab (soc-homelab)',
        hint: 'GitHub',
        icon: ExternalLink,
        action: () => {
          window.open(homelab.linkUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      });
    }

    const liveFuztik = PROJECTS.find((p) => p.liveUrl);
    const actionItems: CommandItem[] = [
      ...(liveFuztik?.liveUrl
        ? [
            {
              id: 'action-live-fuztik',
              group: 'Actions' as const,
              label: 'Open Fuztik Live Demo',
              hint: 'Live',
              icon: ExternalLink,
              action: () => {
                window.open(liveFuztik.liveUrl, '_blank', 'noopener,noreferrer');
                onClose();
              },
            },
          ]
        : []),
      {
        id: 'action-replay',
        group: 'Actions',
        label: 'Replay Attack-to-Detection Simulation',
        hint: 'Case Study',
        icon: Play,
        action: () => {
          onClose();
          onReplaySimulation();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copied === 'email' ? 'Email Copied!' : 'Copy Email Address',
        hint: PROFILE.email,
        icon: copied === 'email' ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied('email');
            window.setTimeout(() => {
              setCopied(null);
              onClose();
            }, 650);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'action-whatsapp',
        group: 'Actions',
        label: 'Message on WhatsApp',
        hint: PROFILE.phone,
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.whatsappUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'action-copy-phone',
        group: 'Actions',
        label: copied === 'phone' ? 'Phone Number Copied!' : 'Copy Mobile Number',
        hint: PROFILE.phone,
        icon: copied === 'phone' ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.phone);
            setCopied('phone');
            window.setTimeout(() => {
              setCopied(null);
              onClose();
            }, 650);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: Download,
        action: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumePath;
          link.download = PROFILE.resumeFilename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
    ];

    return [...actionItems, ...pageItems, ...projectItems];
  }, [navigate, onClose, onReplaySimulation, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((idx) =>
          filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose, filtered, selectedIndex]);

  const groups: CommandItem['group'][] = ['Actions', 'Pages', 'Projects'];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020403]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[#39ff88]/28 bg-[#0c1410] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 border-b border-[#39ff88]/14 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#39ff88]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, project, or action..."
                aria-label="Search portfolio commands"
                className="w-full bg-transparent text-sm text-[#d7ffe6] placeholder:text-[#5e826c] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 text-[#8fb89f] transition hover:border-[#39ff88]/30 hover:text-[#39ff88]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center font-mono text-xs text-[#5e826c]">
                  No matching commands for “{query}”
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#5e826c] uppercase">
                        {group}
                      </p>
                      <ul className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIndex = filtered.indexOf(item);
                          const isSelected = flatIndex === selectedIndex;
                          const Icon = item.icon;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setSelectedIndex(flatIndex)}
                                onClick={item.action}
                                className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                                  isSelected
                                    ? 'bg-[#39ff88]/12 text-[#d7ffe6]'
                                    : 'text-[#8fb89f] hover:bg-[#39ff88]/8 hover:text-[#d7ffe6]'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <Icon
                                    className={`h-4 w-4 shrink-0 ${
                                      isSelected ? 'text-[#39ff88]' : 'text-[#5e826c]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{item.label}</span>
                                </span>
                                {item.hint && (
                                  <span className="shrink-0 font-mono text-[10px] text-[#5e826c]">
                                    {item.hint}
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#39ff88]/12 bg-[#070d0a] px-4 py-2 font-mono text-[11px] text-[#5e826c]">
              <span className="flex items-center gap-2">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-0.5">
                  <CornerDownLeft className="h-3 w-3" aria-hidden="true" /> Select
                </span>
              </span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
