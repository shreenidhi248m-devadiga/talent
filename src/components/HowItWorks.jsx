import React from 'react';
import { UploadCloud, Cpu, SearchCheck, BookOpenCheck } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Add Employee Data',
    description: 'Enter or upload employee performance and skill information.',
    icon: UploadCloud,
  },
  {
    number: '02',
    title: 'AI Analysis',
    description: 'AI analyzes the available workforce data.',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Identify Skill Gaps',
    description: 'Discover areas that need improvement.',
    icon: SearchCheck,
  },
  {
    number: '04',
    title: 'Training Recommendations',
    description: 'Receive suggested training and development activities.',
    icon: BookOpenCheck,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            How It Works
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B]">
            From raw workforce data to actionable training plans.
          </h2>
          <p className="mt-3.5 text-base text-slate-600 leading-relaxed">
            A streamlined four-step workflow designed to turn performance evaluations and skill
            records into clear development decisions.
          </p>
        </div>

        {/* Clean Horizontal Process Layout */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connector line */}
          <div
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-slate-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group relative flex flex-col items-start lg:items-center lg:text-center p-6 lg:p-4 rounded-2xl border border-slate-200/80 lg:border-transparent bg-slate-50/50 lg:bg-transparent hover:bg-slate-50/70 lg:hover:bg-transparent transition-colors"
                >
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-[#0B1B3B] group-hover:border-[#0D9488] group-hover:shadow-sm transition-all duration-200">
                    <Icon className="w-6 h-6 text-[#0D9488]" strokeWidth={1.75} />
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0B1B3B] text-white text-[11px] font-semibold flex items-center justify-center tabular-nums shadow-xs">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-[#0B1B3B]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
