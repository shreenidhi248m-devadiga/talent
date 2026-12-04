import React from 'react';
import {
  TrendingUp,
  Target,
  GraduationCap,
  LayoutDashboard,
} from 'lucide-react';

const FEATURES = [
  {
    title: 'Performance Analytics',
    description:
      'Monitor individual and team performance trends across review cycles with clear, benchmarked metrics.',
    icon: TrendingUp,
  },
  {
    title: 'Skill Gap Analysis',
    description:
      'Compare employee capabilities against role expectations to identify priority gaps early.',
    icon: Target,
  },
  {
    title: 'Smart Training Recommendations',
    description:
      'Match employees with targeted learning tracks aligned to identified skill gaps and career goals.',
    icon: GraduationCap,
  },
  {
    title: 'HR & Employee Portals',
    description:
      'Dedicated workspaces for HR leaders and employees with role-specific KPIs, insights, and exportable reports.',
    icon: LayoutDashboard,
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#081225] border-b border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            Platform Capabilities
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
            Everything HR teams need to grow talent.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Turn performance evaluations and skill assessments into clear, measurable development plans.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl bg-white dark:bg-[#0D1A30] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 hover:border-[#0D9488]/50 dark:hover:border-[#14B8A6]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#0B1B3B] dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
