import React from 'react';
import { ArrowRight, ShieldCheck, BarChart2, Layers } from 'lucide-react';
import { HeroDashboardMockup } from './HeroDashboardMockup';

export function Hero({ onOpenAuth }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white dark:bg-[#060E1F] border-b border-slate-100 dark:border-slate-800/80 bg-enterprise-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF]">
                AI-POWERED WORKFORCE INTELLIGENCE
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-[#0B1B3B] dark:text-white leading-[1.08]">
                Build a Smarter and More Skilled Workforce.
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                Turn Workforce Data Into Smarter Decisions.
              </p>
              <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                TalentMetric uses AI to analyze employee performance, identify critical skill gaps
                against role benchmarks, and recommend targeted training—so HR leaders can build a
                stronger, future-ready organization.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl shadow-sm transition-all duration-150 cursor-pointer group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 text-[#14B8A6] dark:text-white transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200 bg-white dark:bg-[#0B1528] hover:bg-slate-50 dark:hover:bg-[#101F3A] border border-slate-200 dark:border-slate-700 rounded-xl transition-colors"
              >
                Explore Features
              </a>
            </div>

            {/* Subtle Enterprise Trust Bar */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-3 gap-4 max-w-lg">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <BarChart2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                <span>Real-time KPI tracking</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <Layers className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                <span>Role-based benchmarks</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <ShieldCheck className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                <span>Enterprise-ready data</span>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic SaaS Dashboard Preview */}
          <div className="lg:col-span-6 animate-fade-up-delay-1">
            <HeroDashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
