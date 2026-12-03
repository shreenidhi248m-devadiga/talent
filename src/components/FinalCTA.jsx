import React from 'react';
import { ArrowRight } from 'lucide-react';

export function FinalCTA({ onOpenAuth, onOpenContact }) {
  return (
    <section className="py-20 sm:py-24 bg-[#F8FAFC] dark:bg-[#081225]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1B3B] dark:bg-[#0D1A30] border border-[#0B1B3B] dark:border-slate-700 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 text-center shadow-[0_20px_50px_-15px_rgba(11,27,59,0.25)]">
          {/* Subtle architectural grid overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundSize: '36px 36px',
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
              Start With TalentMetric
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight">
              Make Better Workforce Decisions With AI.
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Discover workforce insights and help your employees grow with TalentMetric.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0B1B3B] bg-[#14B8A6] hover:bg-[#0D9488] hover:text-white rounded-xl shadow-sm transition-all duration-150 cursor-pointer group"
              >
                Get Started Today
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors cursor-pointer"
              >
                Request Enterprise Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
