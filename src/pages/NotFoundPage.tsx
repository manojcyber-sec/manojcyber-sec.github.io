import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-12rem)] max-w-lg items-center justify-center px-4 pt-24 pb-16">
      <div className="w-full rounded-2xl border border-[#39ff88]/22 bg-[#0c1410] p-8 text-center">
        <span className="inline-block rounded-full border border-[#ff4d5e]/35 bg-[#ff4d5e]/10 px-3 py-1 font-mono text-xs tracking-wider text-[#ff4d5e]">
          404 · NOT FOUND
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold text-[#d7ffe6]">
          Page not found
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#8fb89f]">
          The route you tried to open does not exist. Return to the Home page to browse my
          portfolio.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#39ff88] px-5 py-2.5 font-mono text-xs font-semibold text-[#050807] transition hover:bg-[#5cff9d]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
