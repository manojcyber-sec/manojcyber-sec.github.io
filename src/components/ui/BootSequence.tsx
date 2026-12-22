import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  { label: 'Initializing defensive telemetry interface', tag: 'OK' },
  { label: 'Loading project dossier & triage modules', tag: 'OK' },
  { label: 'Verification complete — access granted', tag: 'READY' },
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [stepIndex, setStepIndex] = useState(0);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem('bm_boot_seen', '1');
    } catch {
      // ignore storage errors
    }
    window.setTimeout(onComplete, 220);
  }, [onComplete]);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setStepIndex(1), 360);
    const t2 = window.setTimeout(() => setStepIndex(2), 780);
    const t3 = window.setTimeout(dismiss, 1450);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('keydown', handleKey);
    };
  }, [prefersReduced, dismiss, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio boot sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.22, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050807] px-6"
        >
          <div className="cyber-grid-bg pointer-events-none absolute inset-0 opacity-60" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="relative w-full max-w-md rounded-2xl border border-[#39ff88]/25 bg-[#0c1410]/95 p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#39ff88]/30 bg-[#39ff88]/10 text-[#39ff88]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs tracking-wider text-[#39ff88] uppercase">
                    manojcyber-sec
                  </p>
                  <p className="font-display text-sm font-semibold text-[#d7ffe6]">
                    Blue Team Portfolio
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={dismiss}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#39ff88]/25 bg-[#050807]/80 px-3 py-1.5 font-mono text-xs text-[#d7ffe6] transition hover:border-[#39ff88] hover:text-[#39ff88]"
              >
                Skip
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              {BOOT_STEPS.map((step, idx) => {
                const active = idx <= stepIndex;
                return (
                  <div
                    key={step.label}
                    className={`flex items-center justify-between gap-3 transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-25'
                    }`}
                  >
                    <span className="text-[#d7ffe6]/90">
                      <span className="mr-2 text-[#39ff88]">&gt;</span>
                      {step.label}
                    </span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        active
                          ? 'bg-[#39ff88]/15 text-[#39ff88]'
                          : 'bg-white/5 text-[#8fb89f]'
                      }`}
                    >
                      {step.tag}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-[#39ff88]/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left rounded-full bg-[#39ff88]"
              />
            </div>

            <p className="mt-3 text-center font-mono text-[11px] text-[#5e826c]">
              Press Esc or Enter to skip intro
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
