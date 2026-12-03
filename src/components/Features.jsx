import React from 'react';
import {
  TrendingUp,
  Sparkles,
  Target,
  GraduationCap,
  LayoutDashboard,
} from 'lucide-react';

const FEATURES = [
  {
    title: 'Employee Performance Analytics',
    description:
      'Analyze employee performance data and display meaningful performance trends across teams, roles, and review cycles.',
    icon: TrendingUp,
  },
  {
    title: 'AI Workforce Insights',
    description:
      'Generate useful insights from employee performance and workforce information to surface emerging patterns early.',
    icon: Sparkles,
  },
  {
    title: 'Skill Gap Analysis',
    description:
      'Identify missing or weak skills by comparing employee skills with defined role requirements and organizational benchmarks.',
    icon: Target,
  },
  {
    title: 'Smart Training Recommendations',
    description:
      'Recommend suitable learning and development activities based on identified skill gaps and career progression paths.',
    icon: GraduationCap,
  },
  {
    title: 'HR Analytics Dashboard',
    description:
      'Provide visual reports, charts and workforce performance summaries built for executive clarity and HR planning.',
    icon: LayoutDashboard,
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Platform Capabilities
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B]">
            Intelligent analytics built for modern HR teams.
          </h2>
          <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
            Understand employee performance, discover skill gaps, and build a stronger workforce
            with AI-powered insights—all inside one unified platform.
          </p>
        </div>

        {/* 5 Feature Cards: 3 top + 2 bottom balanced grid on desktop, or responsive 6-col */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            // First 3 cards span 2 columns each (row 1), last 2 cards span 3 columns each (row 2) on lg
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <div
                key={feature.title}
                className={`${spanClass} group rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-[#0D9488]/50 hover:shadow-[0_10px_30px_-10px_rgba(11,27,59,0.08)] transition-all duration-200`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] group-hover:bg-[#0B1B3B] group-hover:border-[#0B1B3B] group-hover:text-white transition-colors duration-200">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#0B1B3B]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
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
