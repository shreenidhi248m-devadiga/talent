import React from 'react';
import { ArrowRight, ShieldCheck, BarChart2, Layers } from 'lucide-react';
import { HeroDashboardMockup } from './HeroDashboardMockup';

export function Hero({ onOpenAuth }) {
  return (
    <section
      id="home"
      className="bg-white dark:bg-[#060E1F] border-b border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#0F766E] dark:text-[#2DD4BF]">
                AI Workforce Intelligence
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B1B3B] dark:text-white leading-[1.1]">
                Build a smarter, more skilled workforce.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
                Track employee performance, uncover critical skill gaps against role benchmarks,
                and deliver targeted training recommendations in one clear platform.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 text-[#2DD4BF] dark:text-white transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200 bg-white dark:bg-[#0B1528] hover:bg-slate-50 dark:hover:bg-[#101F3A] border border-slate-200 dark:border-slate-700 rounded-xl transition-colors"
              >
                Explore Features
              </a>
            </div>

            {/* Clean Trust Row */}
            <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                Real-time KPIs
              </span>
              <span className="inline-flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                Role benchmarks
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
                HR &amp; Employee portals
              </span>
            </div>
          </div>

          {/* Right Column: Clean Executive Snapshot */}
          <div className="lg:col-span-6 animate-fade-up-delay-1">
            <HeroDashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
