import React from 'react';
import {
  Sparkles,
  GraduationCap,
  ArrowRight,
  UserPlus,
  RefreshCw,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import {
  DEPARTMENT_PERFORMANCE,
  AI_INSIGHTS,
  TRAINING_RECOMMENDATIONS,
  RECENT_ACTIVITIES,
} from '../../data/dashboardData';

const STATUS_BADGE = {
  'Low Risk':
    'bg-[#F0FDFA] text-[#0F766E] border-[#CCFBF1] dark:bg-[#0D9488]/15 dark:text-[#2DD4BF] dark:border-[#0D9488]/30',
  'On Track':
    'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40',
  'Moderate Gap':
    'bg-slate-100 text-[#0B1B3B] border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600',
  'Action Needed':
    'bg-[#0B1B3B] text-white border-[#0B1B3B] dark:bg-slate-700 dark:border-slate-500',
};

export function DepartmentPerformanceTable({ searchQuery = '' }) {
  const q = searchQuery.trim().toLowerCase();
  const rows = DEPARTMENT_PERFORMANCE.filter(
    (d) =>
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.fullName.toLowerCase().includes(q) ||
      d.skillGapStatus.toLowerCase().includes(q)
  );

  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
          Department Performance
        </h3>
        <span className="text-[11px] font-medium text-slate-400">
          {rows.length} Units
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3 px-5">Department</th>
              <th className="py-3 px-4">Employees</th>
              <th className="py-3 px-4">Avg Score</th>
              <th className="py-3 px-5">Skill Gap Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[14.5px]">
            {rows.map((dept) => (
              <tr
                key={dept.id}
                className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-3.5 px-5 font-semibold text-[#0B1B3B] dark:text-white whitespace-nowrap">
                  {dept.name}
                </td>
                <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-200 tabular-nums whitespace-nowrap">
                  {dept.totalEmployees}
                </td>
                <td className="py-3.5 px-4 min-w-[160px]">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden max-w-[96px]">
                      <div
                        className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
                        style={{ width: `${dept.avgPerformance}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#0B1B3B] dark:text-white tabular-nums">
                      {dept.avgPerformance}%
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-5 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      STATUS_BADGE[dept.skillGapStatus] || STATUS_BADGE['Moderate Gap']
                    }`}
                  >
                    {dept.skillGapStatus}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="py-8 text-center text-xs text-slate-500 dark:text-slate-400"
                >
                  No departments match “{searchQuery}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AiInsightsPanel() {
  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
          <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
            AI Workforce Insights
          </h3>
        </div>
        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
          Live
        </span>
      </div>

      <div className="mt-4 space-y-3.5">
        {AI_INSIGHTS.map((insight) => (
          <div
            key={insight.id}
            className="dashboard-card-hover rounded-xl bg-slate-50/80 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800 p-4 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                {insight.category}
              </span>
              <span className="shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white dark:bg-[#0D1A30] text-[#0F766E] dark:text-[#2DD4BF] border border-slate-200 dark:border-slate-700">
                {insight.metric}
              </span>
            </div>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {insight.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrainingRecommendationsGrid({
  searchQuery = '',
  approvedIds = [],
  onSelectTraining,
}) {
  const q = searchQuery.trim().toLowerCase();
  const items = TRAINING_RECOMMENDATIONS.filter(
    (rec) =>
      !q ||
      rec.target.toLowerCase().includes(q) ||
      rec.skill.toLowerCase().includes(q) ||
      rec.topic.toLowerCase().includes(q)
  );

  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
          <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
            Training Recommendations
          </h3>
        </div>
        <span className="text-xs font-medium text-slate-400">
          {items.length} Matches
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((rec) => (
          <div
            key={rec.id}
            className="dashboard-card-hover rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/60 dark:bg-[#081020] p-4 flex flex-col justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                  {rec.target}
                </span>
                <span className="text-slate-400">{rec.duration}</span>
              </div>
              <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white leading-snug flex items-center justify-between gap-2">
                <span>{rec.topic}</span>
                {approvedIds.includes(rec.id) && (
                  <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0FDFA] dark:bg-[#0D9488]/20 text-[#0F766E] dark:text-[#2DD4BF] border border-[#99F6E4] dark:border-[#0D9488]/40">
                    <CheckCircle2 className="w-3 h-3" />
                    Approved
                  </span>
                )}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Gap: {rec.skill}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                {rec.estimatedLift}
              </span>
              <button
                type="button"
                onClick={() => onSelectTraining(rec)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                View Details
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const ACTIVITY_ICONS = {
  employee: UserPlus,
  performance: RefreshCw,
  analysis: CheckCircle2,
  training: BookOpen,
};

export function RecentActivitiesFeed() {
  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
          Recent Activities
        </h3>
        <span className="text-xs font-medium text-slate-400">Latest</span>
      </div>

      <div className="mt-4 space-y-4">
        {RECENT_ACTIVITIES.map((act) => {
          const Icon = ACTIVITY_ICONS[act.type] || CheckCircle2;
          return (
            <div key={act.id} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                    {act.action}
                  </p>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {act.time}
                  </span>
                </div>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {act.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
