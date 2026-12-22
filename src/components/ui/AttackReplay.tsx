import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ShieldAlert, Search, FileText, Terminal } from 'lucide-react';
import { SIMULATION_STEPS } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const STEP_ICONS = [Terminal, ShieldAlert, Search, FileText];

interface AttackReplayProps {
  externalTrigger?: number;
}

export function AttackReplay({ externalTrigger = 0 }: AttackReplayProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef(0);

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
    if (externalTrigger > 0 && externalTrigger !== lastTriggerRef.current) {
      lastTriggerRef.current = externalTrigger;
      startReplay();
    }
  }, [externalTrigger, startReplay]);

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
      }, 950);
    }

    return clearTimer;
  }, [isPlaying, activeIndex, prefersReduced]);

  const current = SIMULATION_STEPS[activeIndex];
  const isAlert = current.tone === 'alert';
  const progressRatio = activeIndex / (SIMULATION_STEPS.length - 1);

  return (
    <div
      id="attack-simulation"
      className="rounded-2xl border border-[#39ff88]/20 bg-[#050807]/90 p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h4 className="font-display text-base font-semibold text-[#d7ffe6]">
              Attack to Detection Flow
            </h4>
            <span className="rounded-full border border-[#ff4d5e]/35 bg-[#ff4d5e]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#ff4d5e] uppercase">
              simulation
            </span>
          </div>
          <p className="mt-1 text-xs text-[#8fb89f]">
            Animated walkthrough of the brute-force detection and triage pipeline (RFC 5737 documentation IP).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startReplay}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#39ff88] px-3.5 py-2 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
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

      {/* Animated SVG Packet-Flow Rail (Desktop) */}
      <div className="relative mb-3 hidden px-6 lg:block" aria-hidden="true">
        <svg viewBox="0 0 900 44" className="h-11 w-full overflow-visible">
          <defs>
            <linearGradient id="packet-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff4d5e" />
              <stop offset="38%" stopColor="#ff4d5e" />
              <stop offset="62%" stopColor="#39ff88" />
              <stop offset="100%" stopColor="#39ff88" />
            </linearGradient>
          </defs>

          {/* Base track */}
          <line
            x1="40"
            y1="22"
            x2="860"
            y2="22"
            stroke="rgba(57, 255, 136, 0.14)"
            strokeWidth="2"
            strokeDasharray="4 6"
          />

          {/* Active drawn connector */}
          <motion.line
            x1="40"
            y1="22"
            x2="860"
            y2="22"
            stroke="url(#packet-line-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: Math.max(0.02, progressRatio) }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Travelling packet pulse */}
          {!prefersReduced && (
            <motion.circle
              r="5"
              cy="22"
              initial={false}
              animate={{
                cx: 40 + progressRatio * 820,
                fill: isAlert ? '#ff4d5e' : '#39ff88',
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          )}

          {/* Stage anchor nodes */}
          {[40, 313, 586, 860].map((cx, i) => {
            const reached = i <= activeIndex;
            const nodeAlert = SIMULATION_STEPS[i].tone === 'alert';
            return (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="22"
                  r={i === activeIndex ? 10 : 7}
                  fill="#050807"
                  stroke={
                    reached
                      ? nodeAlert
                        ? '#ff4d5e'
                        : '#39ff88'
                      : 'rgba(143, 184, 159, 0.3)'
                  }
                  strokeWidth={i === activeIndex ? 2.5 : 1.5}
                />
                {reached && (
                  <circle
                    cx={cx}
                    cy="22"
                    r="3"
                    fill={nodeAlert ? '#ff4d5e' : '#39ff88'}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Stage selector cards */}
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
                    ? 'border-[#ff4d5e]/70 bg-[#ff4d5e]/10 shadow-[0_0_24px_-14px_rgba(255,77,94,0.75)]'
                    : 'border-[#39ff88]/70 bg-[#39ff88]/10 shadow-[0_0_24px_-14px_rgba(57,255,136,0.7)]'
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

              <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10 lg:hidden">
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
