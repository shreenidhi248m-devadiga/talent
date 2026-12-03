import React from 'react';
import { Check, ArrowUpRight, Shield, LineChart } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Better workforce decisions',
    detail:
      'Replace fragmented spreadsheets with objective performance and capability intelligence.',
  },
  {
    title: 'Improved employee development',
    detail:
      'Give every team member clear visibility into growth priorities and targeted learning paths.',
  },
  {
    title: 'Clear visibility into skill gaps',
    detail:
      'Benchmark current competencies against defined role standards across every department.',
  },
  {
    title: 'Data-driven HR planning',
    detail:
      'Anticipate capability shortages early and align hiring or upskilling with business goals.',
  },
  {
    title: 'More effective training programs',
    detail:
      'Invest L&D budgets where AI analysis shows the highest measurable impact on performance.',
  },
];

export function Benefits({ onOpenContact }) {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-white dark:bg-[#060E1F] border-b border-slate-100 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: About & Value Context */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                Why TalentMetric
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B] dark:text-white leading-tight">
                Designed for strategic HR & executive leadership.
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Organizations don’t suffer from a lack of employee data—they lack a unified system
                to interpret it. TalentMetric bridges performance metrics and skill intelligence so
                people teams can focus on workforce capability, retention, and measurable growth.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-slate-200/90 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0D1A30] p-4">
                <div className="flex items-center gap-2 text-[#0D9488] dark:text-[#2DD4BF]">
                  <LineChart className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Impact</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  3.2x
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Faster skill-gap identification across departments
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/90 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0D1A30] p-4">
                <div className="flex items-center gap-2 text-[#0D9488] dark:text-[#2DD4BF]">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Precision</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  91%
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Role-to-training alignment accuracy score
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1B3B] dark:text-[#2DD4BF] hover:text-[#0D9488] dark:hover:text-teal-300 transition-colors cursor-pointer"
              >
                Speak with our workforce advisory team
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Five Core Benefits Checklist */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#0D1A30] p-6 sm:p-8 space-y-4">
              <div className="pb-2 border-b border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0B1B3B] dark:text-white">
                  Key Organizational Benefits
                </h3>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Enterprise Outcome
                </span>
              </div>

              <div className="divide-y divide-slate-200/70 dark:divide-slate-700/70">
                {BENEFITS.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="py-4 first:pt-2 last:pb-1 flex items-start gap-4 group"
                  >
                    <div className="mt-0.5 w-6 h-6 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center shrink-0 text-[#0D9488] dark:text-[#2DD4BF] group-hover:bg-[#0D9488] group-hover:text-white transition-colors">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
                        {benefit.title}
                      </h4>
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
      </div>
    </section>
  );
}
