import React from 'react';
import {
  Award,
  Target,
  AlertTriangle,
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  RefreshCw,
} from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import { EMPLOYEE_PORTAL_DATA } from '../../data/dashboardData';

const KPI_ICONS = {
  award: Award,
  target: Target,
  alert: AlertTriangle,
  graduation: GraduationCap,
};

const SKILL_STATUS_STYLE = {
  'Exceeds Target':
    'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40',
  'On Track':
    'bg-[#F0FDFA] text-[#0F766E] border-[#CCFBF1] dark:bg-[#0D9488]/15 dark:text-[#2DD4BF] dark:border-[#0D9488]/30',
  'Moderate Gap':
    'bg-slate-100 text-[#0B1B3B] border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600',
  'Priority Gap':
    'bg-[#0B1B3B] text-white border-[#0B1B3B] dark:bg-slate-700 dark:border-slate-500',
};

export function EmployeeKpiCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {EMPLOYEE_PORTAL_DATA.kpis.map((card) => {
        const Icon = KPI_ICONS[card.iconKey] || Award;
        const isTeal = card.iconKey === 'award' || card.iconKey === 'graduation';
        return (
          <div
            key={card.id}
            className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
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
            <div className="mt-3">
              <span className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#0B1B3B] dark:text-white tabular-nums">
                {card.value}
              </span>
            </div>
            <p
              className={`mt-1.5 text-[13px] font-medium ${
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

export function EmployeeAnalyticsCharts({ darkMode = false }) {
  const tickColor = darkMode ? '#94A3B8' : '#64748B';
  const gridColor = darkMode ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.06)';
  const legendColor = darkMode ? '#CBD5E1' : '#334155';

  const trendData = {
    labels: EMPLOYEE_PORTAL_DATA.performanceTrend.labels,
    datasets: [
      {
        label: 'My Score',
        data: EMPLOYEE_PORTAL_DATA.performanceTrend.myScore,
        borderColor: '#0D9488',
        backgroundColor: darkMode
          ? 'rgba(20, 184, 166, 0.16)'
          : 'rgba(13, 148, 136, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 3.5,
        pointBackgroundColor: '#0D9488',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 1.5,
        borderWidth: 2.5,
      },
      {
        label: 'Role Benchmark',
        data: EMPLOYEE_PORTAL_DATA.performanceTrend.roleBenchmark,
        borderColor: darkMode ? '#94A3B8' : '#0B1B3B',
        borderDash: [5, 5],
        tension: 0.25,
        pointRadius: 0,
        borderWidth: 1.5,
        fill: false,
      },
    ],
  };

  const trendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: legendColor,
          boxWidth: 8,
          boxHeight: 8,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 11 },
        },
      },
      tooltip: { backgroundColor: '#0B1B3B', padding: 10, cornerRadius: 8 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } },
      y: {
        min: 76,
        max: 92,
        grid: { color: gridColor },
        ticks: { color: tickColor, font: { size: 11 }, callback: (v) => `${v}%` },
      },
    },
  };

  const skillsBarData = {
    labels: EMPLOYEE_PORTAL_DATA.skillsBreakdown.map((s) => s.skill.split(' ')),
    datasets: [
      {
        label: 'My Score',
        data: EMPLOYEE_PORTAL_DATA.skillsBreakdown.map((s) => s.current),
        backgroundColor: '#14B8A6',
        borderRadius: 6,
      },
      {
        label: 'Target',
        data: EMPLOYEE_PORTAL_DATA.skillsBreakdown.map((s) => s.target),
        backgroundColor: darkMode ? '#2B4C85' : '#0B1B3B',
        borderRadius: 6,
      },
    ],
  };

  const skillsBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: legendColor,
          boxWidth: 8,
          boxHeight: 8,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 11 },
        },
      },
      tooltip: {
        backgroundColor: '#0B1B3B',
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          title: (items) =>
            EMPLOYEE_PORTAL_DATA.skillsBreakdown[items[0]?.dataIndex]?.skill || '',
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: tickColor,
          font: { size: 11, weight: '500' },
          maxRotation: 0,
          minRotation: 0,
          autoSkip: false,
          padding: 4,
        },
      },
      y: {
        min: 60,
        max: 100,
        grid: { color: gridColor },
        ticks: { color: tickColor, font: { size: 11 }, callback: (v) => `${v}%` },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
            My Performance Trend
          </h3>
          <span className="text-[11px] font-medium text-slate-400">Mar – Oct</span>
        </div>
        <div className="h-60">
          <Line data={trendData} options={trendOptions} />
        </div>
      </div>

      <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
            Skills vs. Role Target
          </h3>
          <span className="text-[11px] font-medium text-slate-400">5 Core Skills</span>
        </div>
        <div className="h-60">
          <Bar data={skillsBarData} options={skillsBarOptions} />
        </div>
      </div>
    </div>
  );
}

export function EmployeeSkillsTable({ searchQuery = '' }) {
  const q = searchQuery.trim().toLowerCase();
  const rows = EMPLOYEE_PORTAL_DATA.skillsBreakdown.filter(
    (s) =>
      !q ||
      s.skill.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q) ||
      s.action.toLowerCase().includes(q)
  );

  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
            My Skill Gap Breakdown
          </h3>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
            Individual competency assessment against your role framework
          </p>
        </div>
        <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
          {rows.length} Core Skills
        </span>
      </div>

      <div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3 pl-5 pr-2.5">Skill Name</th>
              <th className="py-3 px-2.5">Current vs. Target</th>
              <th className="py-3 px-2.5">Status</th>
              <th className="py-3 pl-2.5 pr-5">Next Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[13.5px]">
            {rows.map((item) => (
              <tr
                key={item.skill}
                className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-3.5 pl-5 pr-2.5 font-semibold text-[#0B1B3B] dark:text-white leading-snug">
                  {item.skill}
                </td>
                <td className="py-3.5 px-2.5">
                  <div className="flex items-center gap-2">
                    <div className="relative w-14 sm:w-16 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0">
                      <div
                        className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
                        style={{ width: `${item.current}%` }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-[#0B1B3B] dark:bg-white"
                        style={{ left: `${item.target}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#0B1B3B] dark:text-white tabular-nums whitespace-nowrap">
                      {item.current}% / {item.target}%
                    </span>
                  </div>
                </td>
                <td className="py-3.5 px-2.5 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11.5px] font-medium border ${
                      SKILL_STATUS_STYLE[item.status] || SKILL_STATUS_STYLE['On Track']
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3.5 pl-2.5 pr-5 text-[13px] font-medium text-slate-700 dark:text-slate-300 leading-snug">
                  {item.action}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function EmployeeInsightsPanel() {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
              AI Career Insights
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personalized growth &amp; promotion readiness signals
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3.5">
        {EMPLOYEE_PORTAL_DATA.aiCareerInsights.map((insight) => (
          <div
            key={insight.id}
            className="dashboard-card-hover rounded-xl bg-slate-50/80 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800 p-4 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                {insight.category}
              </span>
              <span className="shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white dark:bg-[#0D1A30] text-[#0F766E] dark:text-[#2DD4BF] border border-slate-200 dark:border-slate-700">
                {insight.metric}
              </span>
            </div>
            <p className="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {insight.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmployeeTrainingGrid({
  searchQuery = '',
  approvedIds = [],
  onSelectTraining,
}) {
  const q = searchQuery.trim().toLowerCase();
  const items = EMPLOYEE_PORTAL_DATA.myTrainings.filter(
    (t) =>
      !q ||
      t.topic.toLowerCase().includes(q) ||
      t.skill.toLowerCase().includes(q) ||
      t.status.toLowerCase().includes(q)
  );

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
              My Recommended Trainings
            </h3>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">
              Learning tracks tailored to your role &amp; skill gaps
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        {items.map((rec) => (
          <div
            key={rec.id}
            className="dashboard-card-hover rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/60 dark:bg-[#081020] p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                  {rec.target} • {rec.duration}
                </p>
                <h4 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white mt-0.5 flex flex-wrap items-center gap-2">
                  <span>{rec.topic}</span>
                  {approvedIds.includes(rec.id) && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F0FDFA] dark:bg-[#0D9488]/20 text-[#0F766E] dark:text-[#2DD4BF] border border-[#99F6E4] dark:border-[#0D9488]/40">
                      <CheckCircle2 className="w-3 h-3" />
                      Approved
                    </span>
                  )}
                </h4>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Skill: {rec.skill}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTraining(rec)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                View Details
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">{rec.status}</span>
                <span className="font-semibold text-[#0B1B3B] dark:text-white tabular-nums">
                  {rec.progress}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
                  style={{ width: `${rec.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const EMP_ACT_ICONS = {
  training: BookOpen,
  performance: RefreshCw,
  analysis: CheckCircle2,
};

export function EmployeeRecentActivities() {
  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
          My Recent Activities
        </h3>
        <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
          Your latest evaluations and learning milestones
        </p>
      </div>

      <div className="mt-4 space-y-4">
        {EMPLOYEE_PORTAL_DATA.recentActivities.map((act) => {
          const Icon = EMP_ACT_ICONS[act.type] || CheckCircle2;
          return (
            <div key={act.id} className="flex items-start gap-3.5">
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
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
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
