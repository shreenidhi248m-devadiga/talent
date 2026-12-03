import React from 'react';

export function Logo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textColor = light
    ? 'text-white'
    : 'text-[#0B1B3B] dark:text-white';
  const subTextColor = light
    ? 'text-slate-400'
    : 'text-slate-500 dark:text-slate-400';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-lg flex items-center justify-center ${
          light
            ? 'bg-white/10 border border-white/15'
            : 'bg-[#0B1B3B] dark:bg-[#132852] dark:border dark:border-slate-700 shadow-xs'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="13" width="3.2" height="6.5" rx="1" fill="#14B8A6" />
          <rect x="10.4" y="9" width="3.2" height="10.5" rx="1" fill="#FFFFFF" />
          <rect x="16.8" y="4.5" width="3.2" height="15" rx="1" fill="#14B8A6" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`text-[17px] font-semibold tracking-tight ${textColor}`}>
          TalentMetric
        </span>
        {size === 'lg' && (
          <span className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${subTextColor}`}>
            AI Workforce Analytics
          </span>
        )}
      </div>
    </div>
  );
}
