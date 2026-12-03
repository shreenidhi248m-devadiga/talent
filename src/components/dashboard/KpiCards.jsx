import React from 'react';
import { Users, Award, AlertTriangle, GraduationCap } from 'lucide-react';
import { KPI_SUMMARY } from '../../data/dashboardData';

const ICON_MAP = {
  users: Users,
  award: Award,
  alert: AlertTriangle,
  graduation: GraduationCap,
};

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {KPI_SUMMARY.map((card) => {
        const Icon = ICON_MAP[card.iconKey] || Users;
        const isTeal = card.iconKey === 'award' || card.iconKey === 'graduation';

        return (
          <div
            key={card.id}
            className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#0D9488]/40 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 ${
                  isTeal
                    ? 'bg-[#F0FDFA] dark:bg-[#0D9488]/15 border-[#CCFBF1] dark:border-[#0D9488]/30 text-[#0D9488] dark:text-[#2DD4BF]'
                    : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700 text-[#0B1B3B] dark:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.9} />
              </div>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-2">
              <span className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0B1B3B] dark:text-white tabular-nums">
                {card.value}
              </span>
            </div>

            <p
              className={`mt-1.5 text-xs font-medium ${
                card.positive
                  ? 'text-[#0F766E] dark:text-[#2DD4BF]'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {card.delta}
            </p>
          </div>
        );
      })}
    </div>
  );
}
