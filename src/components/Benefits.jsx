import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Better workforce decisions',
    detail: 'Replace fragmented spreadsheets with clear performance and skill intelligence.',
  },
  {
    title: 'Clear visibility into skill gaps',
    detail: 'Benchmark competencies against defined role standards across every team.',
  },
  {
    title: 'Targeted employee development',
    detail: 'Guide each employee with personalized training priorities and readiness scores.',
  },
  {
    title: 'Measurable training ROI',
    detail: 'Focus L&D budgets where AI analysis shows the strongest impact on performance.',
  },
];

export function Benefits({ onOpenContact }) {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-white dark:bg-[#060E1F] border-b border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              Why TalentMetric
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B] dark:text-white leading-tight">
              Built for strategic HR &amp; people leaders.
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              TalentMetric connects performance reviews, role benchmarks, and learning plans in
              one simple system—so teams can act on workforce data with confidence.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1528] p-4">
                <p className="text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  3.2x
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Faster skill-gap discovery
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1528] p-4">
                <p className="text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  91%
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Training-to-role alignment
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B3B] dark:text-[#2DD4BF] hover:text-[#0D9488] dark:hover:text-teal-300 transition-colors cursor-pointer pt-1"
            >
              Speak with our team
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1528] p-6 sm:p-8 divide-y divide-slate-200/80 dark:divide-slate-800">
              {BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5"
                >
                  <div className="mt-0.5 w-6 h-6 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center shrink-0 text-[#0D9488] dark:text-[#2DD4BF]">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {benefit.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
