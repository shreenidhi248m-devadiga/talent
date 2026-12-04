import React from 'react';
import { ArrowRight } from 'lucide-react';

export function FinalCTA({ onOpenAuth, onOpenContact }) {
  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#081225]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1B3B] dark:bg-[#0D1A30] border border-[#0B1B3B] dark:border-slate-800 px-6 py-12 sm:px-12 sm:py-14 text-center">
          <div className="max-w-xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Make better workforce decisions with AI.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Give HR leaders and employees clear visibility into performance, skill gaps, and growth.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B1B3B] bg-[#14B8A6] hover:bg-[#0D9488] hover:text-white rounded-xl transition-colors cursor-pointer group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors cursor-pointer"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
