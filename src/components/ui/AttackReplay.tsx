import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ShieldAlert, Search, FileText, Terminal } from 'lucide-react';
import { SIMULATION_STEPS } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const STEP_ICONS = [Terminal, ShieldAlert, Search, FileText];

export function AttackReplay() {
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startReplay = useCallback(() => {
    clearTimer();
    setActiveIndex(0);
    setIsPlaying(true);
  }, []);

  const resetReplay = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const stepDelay = prefersReduced ? 650 : 1250;
    if (activeIndex < SIMULATION_STEPS.length - 1) {
      timerRef.current = window.setTimeout(() => {
        setActiveIndex((idx) => idx + 1);
      }, stepDelay);
    } else {
      timerRef.current = window.setTimeout(() => {
        setIsPlaying(false);
      }, 900);
    }

    return clearTimer;
  }, [isPlaying, activeIndex, prefersReduced]);

  const current = SIMULATION_STEPS[activeIndex];
  const isAlert = current.tone === 'alert';

  return (
    <div className="rounded-2xl border border-[#39ff88]/20 bg-[#050807]/85 p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h4 className="font-display text-base font-semibold text-[#d7ffe6]">
              Attack to Detection Flow
            </h4>
            <span className="rounded-full border border-[#ff4d5e]/35 bg-[#ff4d5e]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#ff4d5e] uppercase">
              simulation
            </span>
          </div>
          <p className="mt-1 text-xs text-[#8fb89f]">
            Interactive walkthrough of the brute-force detection and triage pipeline (RFC 5737 documentation IP).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startReplay}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#39ff88] px-3.5 py-2 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d] disabled:opacity-70"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {isPlaying ? 'Playing...' : 'Replay Flow'}
          </button>
          <button
            type="button"
            onClick={resetReplay}
            aria-label="Reset simulation"
            className="inline-flex items-center justify-center rounded-lg border border-[#39ff88]/25 bg-[#0c1410] p-2 text-[#8fb89f] transition hover:border-[#39ff88]/50 hover:text-[#39ff88]"
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Stepper rail */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" role="tablist" aria-label="Simulation stages">
        {SIMULATION_STEPS.map((step, idx) => {
          const Icon = STEP_ICONS[idx];
          const isReached = idx <= activeIndex;
          const isCurrent = idx === activeIndex;
          const stepAlert = step.tone === 'alert';

          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => {
                clearTimer();
                setIsPlaying(false);
                setActiveIndex(idx);
              }}
              className={`relative flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                isCurrent
                  ? stepAlert
                    ? 'border-[#ff4d5e]/70 bg-[#ff4d5e]/10 shadow-[0_0_24px_-12px_rgba(255,77,94,0.65)]'
                    : 'border-[#39ff88]/70 bg-[#39ff88]/10 shadow-[0_0_24px_-12px_rgba(57,255,136,0.6)]'
                  : isReached
                  ? 'border-[#39ff88]/30 bg-[#0c1410]'
                  : 'border-white/10 bg-[#0c1410]/55 opacity-70 hover:opacity-100 hover:border-[#39ff88]/30'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-wider text-[#8fb89f]">
                  {step.stage}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    isCurrent
                      ? stepAlert
                        ? 'text-[#ff4d5e]'
                        : 'text-[#39ff88]'
                      : isReached
                      ? 'text-[#39ff88]/80'
                      : 'text-[#5e826c]'
                  }`}
                  aria-hidden="true"
                />
              </div>
              <span className="mt-2 font-display text-sm font-semibold text-[#d7ffe6]">
                {step.label}
              </span>
              <span className="mt-0.5 text-[11px] text-[#8fb89f]">{step.actor}</span>

              {/* Progress bar bottom indicator */}
              <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={false}
                  animate={{ scaleX: isReached ? 1 : 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.35 }}
                  className={`h-full origin-left ${
                    stepAlert && isCurrent ? 'bg-[#ff4d5e]' : 'bg-[#39ff88]'
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Live step inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className={`mt-4 rounded-xl border p-4 ${
            isAlert
              ? 'border-[#ff4d5e]/35 bg-[#ff4d5e]/[0.06]'
              : 'border-[#39ff88]/25 bg-[#39ff88]/[0.05]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono text-xs font-medium ${
                isAlert ? 'text-[#ff4d5e]' : 'text-[#39ff88]'
              }`}
            >
              {current.stage} · {current.label}
            </span>
            <span className="font-mono text-[11px] text-[#8fb89f]">{current.actor}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#d7ffe6]/90">{current.detail}</p>
          <div className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#050807] px-3 py-2 font-mono text-[11.5px] text-[#d7ffe6]">
            <span className={isAlert ? 'text-[#ff4d5e]' : 'text-[#39ff88]'}>&gt; </span>
            {current.logSnippet}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
