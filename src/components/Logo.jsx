import React, { useId } from 'react';

export function Logo({ light = false, size = 'md' }) {
  const uid = useId().replace(/:/g, '');
  const barGradId = `tm-bar-${uid}`;
  const lineGradId = `tm-line-${uid}`;

  const boxSize =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
      ? 'h-10 w-10 rounded-xl'
      : 'h-9 w-9 rounded-xl';

  const svgSize =
    size === 'sm' ? 'w-4.5 h-4.5' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  const titleSize =
    size === 'sm'
      ? 'text-[16px]'
      : size === 'lg'
      ? 'text-[19px]'
      : 'text-[18px]';

  const primaryText = light ? 'text-white' : 'text-[#0B1B3B] dark:text-white';
  const accentText = light ? 'text-[#5EEAD4]' : 'text-[#0D9488] dark:text-[#2DD4BF]';
  const subTextColor = light ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} flex items-center justify-center shrink-0 ${
          light
            ? 'bg-white/10 border border-white/20'
            : 'bg-gradient-to-br from-[#0B1B3B] via-[#132852] to-[#0D5C63] ring-1 ring-[#0B1B3B]/15 dark:ring-white/15 shadow-sm'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className={svgSize}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={barGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
            <linearGradient id={lineGradId} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>

          {/* Ascending metric pillars */}
          <rect x="6" y="17.5" width="4.2" height="8" rx="1.5" fill={`url(#${barGradId})`} fillOpacity="0.88" />
          <rect x="13.9" y="12.5" width="4.2" height="13" rx="1.5" fill="#FFFFFF" fillOpacity="0.95" />
          <rect x="21.8" y="8" width="4.2" height="17.5" rx="1.5" fill={`url(#${barGradId})`} />

          {/* Growth trajectory arc & peak AI node */}
          <path
            d="M7.5 13.5C11.5 11.2 17.5 8.5 24.2 5.4"
            stroke={`url(#${lineGradId})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="24.5" cy="5.2" r="2.1" fill="#5EEAD4" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className={`font-display ${titleSize} font-extrabold tracking-tight leading-none`}>
          <span className={primaryText}>Talent</span>
          <span className={accentText}>Metric</span>
        </span>
        {size === 'lg' && (
          <span
            className={`text-[9.5px] font-semibold tracking-[0.14em] uppercase mt-1 ${subTextColor}`}
          >
            AI Workforce Analytics
          </span>
        )}
      </div>
    </div>
  );
}
