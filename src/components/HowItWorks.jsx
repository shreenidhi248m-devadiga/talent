import React from 'react';
import { UploadCloud, Cpu, SearchCheck, BookOpenCheck } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Connect Workforce Data',
    description: 'Import employee profiles, role benchmarks, and performance evaluations.',
    icon: UploadCloud,
  },
  {
    number: '02',
    title: 'Run AI Analysis',
    description: 'Automatically evaluate trends across departments and competencies.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Identify Skill Gaps',
    description: 'Pinpoint missing skills and priority readiness gaps by role.',
    icon: SearchCheck,
  },
  {
    number: '04',
    title: 'Assign Training',
    description: 'Recommend targeted programs and track upskilling progress.',
    icon: BookOpenCheck,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 bg-white dark:bg-[#060E1F] border-b border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            How It Works
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
            From workforce data to action in four steps.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1528] p-6 flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-xs font-bold text-slate-400 tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-semibold text-[#0B1B3B] dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
