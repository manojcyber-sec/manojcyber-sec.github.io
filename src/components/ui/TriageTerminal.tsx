import { useEffect, useState, useCallback } from 'react';
import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import { TERMINAL_TRIAGE_LINES, type TerminalLine } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function toneClass(tone: TerminalLine['tone']): string {
  switch (tone) {
    case 'prompt':
      return 'text-[#d7ffe6] font-medium';
    case 'alert':
      return 'text-[#ff4d5e]';
    case 'accent':
      return 'text-[#39ff88]';
    case 'info':
      return 'text-[#9bd8b5]';
    case 'muted':
      return 'text-[#739982]';
    default:
      return 'text-[#d7ffe6]/90';
  }
}

export function TriageTerminal() {
  const prefersReduced = usePrefersReducedMotion();
  const [visibleCount, setVisibleCount] = useState<number>(
    prefersReduced ? TERMINAL_TRIAGE_LINES.length : 0
  );
  const [charCount, setCharCount] = useState<number>(0);
  const [runKey, setRunKey] = useState(0);

  const replay = useCallback(() => {
    if (prefersReduced) {
      setVisibleCount(TERMINAL_TRIAGE_LINES.length);
      return;
    }
    setVisibleCount(0);
    setCharCount(0);
    setRunKey((k) => k + 1);
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(TERMINAL_TRIAGE_LINES.length);
      return;
    }

    if (visibleCount >= TERMINAL_TRIAGE_LINES.length) return;

    const currentLine = TERMINAL_TRIAGE_LINES[visibleCount];
    if (charCount < currentLine.text.length) {
      const step = currentLine.tone === 'prompt' ? 2 : 4;
      const timer = window.setTimeout(() => {
        setCharCount((c) => Math.min(currentLine.text.length, c + step));
      }, 18);
      return () => window.clearTimeout(timer);
    }

    const pauseTimer = window.setTimeout(() => {
      setVisibleCount((v) => v + 1);
      setCharCount(0);
    }, currentLine.delayMs);

    return () => window.clearTimeout(pauseTimer);
  }, [visibleCount, charCount, prefersReduced, runKey]);

  const isFinished = visibleCount >= TERMINAL_TRIAGE_LINES.length;

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#39ff88]/20 bg-[#070d0a]/95 shadow-2xl">
      {/* Terminal header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#39ff88]/12 bg-[#0c1410] px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <TerminalIcon className="h-3.5 w-3.5 shrink-0 text-[#39ff88]" aria-hidden="true" />
          <span className="truncate font-mono text-[11px] text-[#8fb89f]">
            brute_force_triage.log
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="rounded-full border border-[#39ff88]/25 bg-[#39ff88]/10 px-2 py-0.5 font-mono text-[10px] tracking-wide text-[#39ff88] uppercase">
            illustration
          </span>
          <button
            type="button"
            onClick={replay}
            aria-label="Replay terminal triage illustration"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-transparent text-[#8fb89f] transition hover:border-[#39ff88]/30 hover:text-[#39ff88]"
            title="Replay illustration"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Terminal body */}
      <div
        className="scanline-subtle min-h-[252px] space-y-1.5 overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed sm:text-xs"
        role="region"
        aria-label="Illustrative brute-force triage terminal output showing Event IDs 4625 and 4624"
      >
        {TERMINAL_TRIAGE_LINES.slice(0, visibleCount).map((line) => (
          <div key={line.id} className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}>
            {line.text}
          </div>
        ))}

        {!isFinished && (
          <div
            className={`whitespace-pre-wrap break-words ${toneClass(
              TERMINAL_TRIAGE_LINES[visibleCount].tone
            )}`}
          >
            {TERMINAL_TRIAGE_LINES[visibleCount].text.slice(0, charCount)}
            <span className="ml-0.5 inline-block h-3.5 w-1.5 align-middle bg-[#39ff88] animate-cursor-blink" />
          </div>
        )}

        {isFinished && (
          <div className="flex items-center gap-2 pt-1 text-[#739982]">
            <span className="text-[#39ff88]">$</span>
            <span>waiting for next log stream...</span>
            <span className="inline-block h-3.5 w-1.5 bg-[#39ff88] animate-cursor-blink" />
          </div>
        )}
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between border-t border-[#39ff88]/10 bg-[#0c1410]/70 px-4 py-2 font-mono text-[10px] text-[#5e826c]">
        <span>Event IDs: 4625 (Failed) · 4624 (Success)</span>
        <span>Doc IP: RFC 5737</span>
      </div>
    </div>
  );
}
