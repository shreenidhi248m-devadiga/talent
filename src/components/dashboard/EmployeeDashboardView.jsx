import React, { useState } from 'react';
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
  Plus,
  X,
  Pencil,
  TrendingUp,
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

export function EmployeeAnalyticsCharts({
  darkMode = false,
  skills = EMPLOYEE_PORTAL_DATA.skillsBreakdown,
}) {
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
    labels: skills.map((s) => s.skill.split(' ')),
    datasets: [
      {
        label: 'My Score',
        data: skills.map((s) => s.current),
        backgroundColor: '#14B8A6',
        borderRadius: 6,
      },
      {
        label: 'Target',
        data: skills.map((s) => s.target),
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
          title: (items) => skills[items[0]?.dataIndex]?.skill || '',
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
          <span className="text-[11px] font-medium text-slate-400">
            {skills.length} Core Skills
          </span>
        </div>
        <div className="h-60">
          <Bar data={skillsBarData} options={skillsBarOptions} />
        </div>
      </div>
    </div>
  );
}

function computeSkillStatus(current, target) {
  if (current > target) return 'Exceeds Target';
  if (current >= target) return 'On Track';
  if (target - current <= 10) return 'Moderate Gap';
  return 'Priority Gap';
}

export function EmployeeSkillsTable({
  searchQuery = '',
  skills = EMPLOYEE_PORTAL_DATA.skillsBreakdown,
  onAddSkill,
  onUpdateSkill,
  onRemoveSkill,
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [form, setForm] = useState({
    skill: '',
    current: '75',
    target: '85',
    action: '',
  });

  const q = searchQuery.trim().toLowerCase();
  const rows = skills.filter(
    (s) =>
      !q ||
      s.skill.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q) ||
      s.action.toLowerCase().includes(q)
  );

  const startAdd = () => {
    if (showAdd) {
      setShowAdd(false);
      setEditingSkill(null);
      setForm({ skill: '', current: '75', target: '85', action: '' });
      return;
    }
    setEditingSkill(null);
    setForm({ skill: '', current: '75', target: '85', action: '' });
    setShowAdd(true);
  };

  const startEdit = (item) => {
    setEditingSkill(item.skill);
    setForm({
      skill: item.skill,
      current: String(item.current),
      target: String(item.target),
      action: item.action || '',
    });
    setShowAdd(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.skill.trim();
    if (!name) return;
    const current = Math.min(100, Math.max(0, Number(form.current) || 0));
    const target = Math.min(100, Math.max(1, Number(form.target) || 85));
    const status = computeSkillStatus(current, target);
    const defaultAction =
      current >= target ? 'Maintain Proficiency' : `Upskill in ${name}`;

    if (editingSkill && onUpdateSkill) {
      const existing = skills.find((s) => s.skill === editingSkill);
      onUpdateSkill(editingSkill, {
        skill: name,
        current,
        target,
        status,
        action: form.action.trim() || defaultAction,
        ...(existing?.custom ? { custom: true } : {}),
      });
    } else {
      onAddSkill?.({
        skill: name,
        current,
        target,
        status,
        action: form.action.trim() || defaultAction,
        custom: true,
      });
    }

    setEditingSkill(null);
    setForm({ skill: '', current: '75', target: '85', action: '' });
    setShowAdd(false);
  };

  return (
    <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.03)] overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
            My Skill Gap Breakdown
          </h3>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
            Individual competency assessment against your role framework
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
            {rows.length} Core Skills
          </span>
          {onAddSkill && (
            <button
              type="button"
              onClick={startAdd}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              {showAdd ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              <span>{showAdd ? 'Cancel' : 'Add Skill'}</span>
            </button>
          )}
        </div>
      </div>

      {showAdd && (
        <form
          onSubmit={handleSubmit}
          className="px-5 py-4 bg-slate-50/75 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-4">
            <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Skill Name *
            </label>
            <input
              type="text"
              required
              value={form.skill}
              onChange={(e) => setForm({ ...form, skill: e.target.value })}
              placeholder="e.g. System Design"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-[#0B1B3B] dark:text-white focus:outline-none focus:border-[#0D9488]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Current (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              required
              value={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-[#0B1B3B] dark:text-white focus:outline-none focus:border-[#0D9488]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Target (%)
            </label>
            <input
              type="number"
              min="1"
              max="100"
              required
              value={form.target}
              onChange={(e) => setForm({ ...form, target: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-[#0B1B3B] dark:text-white focus:outline-none focus:border-[#0D9488]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Next Action
            </label>
            <input
              type="text"
              value={form.action}
              onChange={(e) => setForm({ ...form, action: e.target.value })}
              placeholder="Optional plan"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-[#0B1B3B] dark:text-white focus:outline-none focus:border-[#0D9488]"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full py-2 px-3 rounded-xl text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              {editingSkill ? 'Update Skill' : 'Save Skill'}
            </button>
          </div>
        </form>
      )}

      <div>
        <table className="w-full table-fixed text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 text-[11.5px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3 pl-5 pr-2 w-[27%]">Skill Name</th>
              <th className="py-3 px-2 w-[26%]">Current vs. Target</th>
              <th className="py-3 px-2 w-[21%]">Status</th>
              <th className="py-3 pl-2 pr-4 w-[26%]">Next Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-[13.5px]">
            {rows.map((item) => (
              <tr
                key={item.skill}
                className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-3.5 pl-5 pr-2 font-semibold text-[#0B1B3B] dark:text-white leading-snug break-words">
                  {item.skill}
                </td>
                <td className="py-3.5 px-2">
                  <div className="flex items-center gap-2">
                    <div className="relative w-12 sm:w-14 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0">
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
                <td className="py-3.5 px-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap ${
                      SKILL_STATUS_STYLE[item.status] || SKILL_STATUS_STYLE['On Track']
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3.5 pl-2 pr-4 text-[13px] font-medium text-slate-700 dark:text-slate-300 leading-snug break-words">
                  <div className="flex items-center justify-between gap-1.5">
                    <span>{item.action}</span>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {onUpdateSkill && (
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          className="p-1 rounded-md text-slate-400 hover:text-[#0D9488] dark:hover:text-[#2DD4BF] hover:bg-[#F0FDFA] dark:hover:bg-[#0D9488]/15 cursor-pointer"
                          aria-label={`Edit ${item.skill}`}
                          title="Edit skill"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {item.custom && onRemoveSkill && (
                        <button
                          type="button"
                          onClick={() => onRemoveSkill(item.skill)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer"
                          aria-label={`Remove ${item.skill}`}
                          title="Remove skill"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function EmployeeSkillImprovementPanel({
  skills = EMPLOYEE_PORTAL_DATA.skillsBreakdown,
  onUpdateSkill,
}) {
  const gaps = skills
    .filter((s) => s.current < s.target)
    .sort((a, b) => (b.target - b.current) - (a.target - a.current));
  const onTargetCount = skills.length - gaps.length;
  const avgReadiness = skills.length
    ? Math.round(
        skills.reduce(
          (sum, s) => sum + Math.min(100, (s.current / Math.max(1, s.target)) * 100),
          0
        ) / skills.length
      )
    : 100;

  const handleLogProgress = (item) => {
    if (!onUpdateSkill) return;
    const nextCurrent = Math.min(100, item.current + 5);
    onUpdateSkill(item.skill, {
      ...item,
      current: nextCurrent,
      status: computeSkillStatus(nextCurrent, item.target),
    });
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)] space-y-5">
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
              Skill Improvement Plan
            </h3>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">
              Focused targets and progress tracking to close your active skill gaps
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0B1B3B] dark:text-slate-200 tabular-nums">
            {gaps.length} {gaps.length === 1 ? 'Gap' : 'Gaps'} to Close
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30 tabular-nums">
            {onTargetCount}/{skills.length} On Target • {avgReadiness}% Readiness
          </span>
        </div>
      </div>

      {gaps.length === 0 ? (
        <div className="rounded-xl bg-[#F0FDFA]/60 dark:bg-[#0D9488]/10 border border-[#CCFBF1] dark:border-[#0D9488]/30 p-5 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
          <p className="text-sm font-medium text-[#0B1B3B] dark:text-white">
            All {skills.length} core skills currently meet or exceed your role benchmark targets.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gaps.map((item) => {
            const gapPoints = item.target - item.current;
            return (
              <div
                key={item.skill}
                className="dashboard-card-hover rounded-xl bg-slate-50/80 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                      {item.skill}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Next Action: <span className="font-medium text-slate-700 dark:text-slate-200">{item.action}</span>
                    </p>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border tabular-nums ${
                      SKILL_STATUS_STYLE[item.status] || SKILL_STATUS_STYLE['Moderate Gap']
                    }`}
                  >
                    -{gapPoints}% to target
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium tabular-nums">
                    <span className="text-slate-500 dark:text-slate-400">
                      Current: <strong className="text-[#0B1B3B] dark:text-white">{item.current}%</strong>
                    </span>
                    <span className="text-[#0F766E] dark:text-[#2DD4BF]">
                      Target: {item.target}%
                    </span>
                  </div>
                  <div className="relative h-2 w-full rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6] transition-all duration-300"
                      style={{ width: `${item.current}%` }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-[#0B1B3B] dark:bg-white"
                      style={{ left: `${item.target}%` }}
                    />
                  </div>
                </div>

                {onUpdateSkill && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleLogProgress(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#0D9488]/15 hover:bg-[#CCFBF1] dark:hover:bg-[#0D9488]/25 border border-[#99F6E4] dark:border-[#0D9488]/35 transition-colors cursor-pointer"
                    >
                      <TrendingUp className="w-3.5 h-3.5" />
                      Log +5% Improvement
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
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
