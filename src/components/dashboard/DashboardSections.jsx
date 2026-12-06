import React, { useState, useEffect, useRef } from 'react';
import {
  UserPlus,
  Download,
  FileText,
  CheckCircle2,
  X,
  GraduationCap,
  Clock,
  Sparkles,
  Sun,
  Moon,
  FileSpreadsheet,
  Camera,
  Trash2,
  User,
} from 'lucide-react';
import {
  EMPLOYEES_DIRECTORY,
  DEPARTMENT_PERFORMANCE,
} from '../../data/dashboardData';
import {
  exportReportAsExcel,
  exportReportAsPdf,
} from '../../utils/reportExporter';

export function TrainingDetailModal({
  training,
  isApproved = false,
  onApprove,
  onClose,
}) {
  useEffect(() => {
    if (!training) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [training, onClose]);

  if (!training) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1B3B]/55 dark:bg-black/70 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={training.topic}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-fade-up my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header */}
        <div className="px-6 py-5 bg-slate-50/60 dark:bg-[#081020]/80 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] dark:text-[#2DD4BF]">
                {training.targetType} Training Plan
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B1B3B] dark:text-white leading-snug mt-0.5">
                {training.topic}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            aria-label="Close training details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clean Structured Body */}
        <div className="px-6 py-5 space-y-5">
          {/* Balanced 2x2 Summary Grid (No awkward line wraps) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50/70 dark:bg-[#081020] border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Target
              </p>
              <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                {training.target}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50/70 dark:bg-[#081020] border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Skill Gap
              </p>
              <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                {training.skill}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50/70 dark:bg-[#081020] border border-slate-200/70 dark:border-slate-800 px-3.5 py-2.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Schedule
              </p>
              <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                {training.duration}
              </p>
            </div>
            <div className="rounded-xl bg-[#F0FDFA]/60 dark:bg-[#0D9488]/10 border border-[#CCFBF1] dark:border-[#0D9488]/30 px-3.5 py-2.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#0F766E]/80 dark:text-[#2DD4BF]/80">
                Expected Impact
              </p>
              <p className="text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] mt-0.5">
                {training.estimatedLift}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {training.description}
          </p>

          {/* Clean Structured Curriculum List */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Curriculum Modules
            </p>
            <ul className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-[#081020]/60 divide-y divide-slate-200/70 dark:divide-slate-800">
              {training.modules.map((mod, idx) => (
                <li
                  key={mod}
                  className="px-4 py-2.5 flex items-center gap-3 text-sm font-medium text-[#0B1B3B] dark:text-slate-200"
                >
                  <span className="w-6 h-6 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clean Footer */}
        <div className="px-6 py-4 bg-slate-50/75 dark:bg-[#081020] border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
            {training.format}
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Close
            </button>
            {isApproved ? (
              <span className="px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40 select-none">
                <CheckCircle2 className="w-4 h-4" />
                Approved &amp; Assigned
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onApprove?.(training.id)}
                className="px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 bg-[#0B1B3B] hover:bg-[#132852] text-white dark:bg-[#0D9488] dark:hover:bg-[#0F766E]"
              >
                <CheckCircle2 className="w-4 h-4" />
                Approve &amp; Assign
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function parseGapPercent(skillGap = '') {
  const match = String(skillGap).match(/-(\d+)%/);
  return match ? Number(match[1]) : 0;
}

function parseGapSubject(skillGap = '') {
  if (!skillGap || skillGap === 'None') return 'None';
  return String(skillGap).replace(/\s*\(-?\d+%\)\s*$/, '').trim();
}

function getTrainingPriority(emp) {
  const gap = parseGapPercent(emp.skillGap);
  if (emp.status === 'Action Needed' || gap >= 15) {
    return {
      label: 'High Training Need',
      rank: 3,
      badge:
        'bg-[#0B1B3B] text-white border-[#0B1B3B] dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/40',
    };
  }
  if (emp.status === 'Moderate Gap' || gap >= 10) {
    return {
      label: 'More Training Needed',
      rank: 2,
      badge:
        'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
    };
  }
  if (gap > 0 || emp.skillGap !== 'None') {
    return {
      label: 'Light Training Need',
      rank: 1,
      badge:
        'bg-slate-100 text-[#0B1B3B] border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600',
    };
  }
  return {
    label: 'On Target',
    rank: 0,
    badge:
      'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40',
  };
}

export function EmployeeManagementView({ searchQuery = '' }) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [onlyNeedsTraining, setOnlyNeedsTraining] = useState(false);
  const [employees, setEmployees] = useState(EMPLOYEES_DIRECTORY);
  const [showAdd, setShowAdd] = useState(false);
  const [newEmp, setNewEmp] = useState({
    name: '',
    role: '',
    department: 'IT',
    performance: '85.0',
  });

  const trainingPriorityList = [...employees]
    .filter((e) => getTrainingPriority(e).rank > 0)
    .sort((a, b) => {
      const gapDiff = parseGapPercent(b.skillGap) - parseGapPercent(a.skillGap);
      if (gapDiff !== 0) return gapDiff;
      return a.performance - b.performance;
    });

  const q = searchQuery.trim().toLowerCase();
  const filtered = employees
    .filter((e) => {
      const matchesDept = deptFilter === 'All' || e.department === deptFilter;
      const matchesNeed = !onlyNeedsTraining || getTrainingPriority(e).rank > 0;
      const matchesQuery =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q) ||
        e.skillGap.toLowerCase().includes(q);
      return matchesDept && matchesNeed && matchesQuery;
    })
    .sort((a, b) =>
      onlyNeedsTraining
        ? parseGapPercent(b.skillGap) - parseGapPercent(a.skillGap)
        : 0
    );

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const nextId = `EMP-${1250 + employees.length}`;
    setEmployees((prev) => [
      {
        id: nextId,
        name: newEmp.name,
        role: newEmp.role,
        department: newEmp.department,
        performance: Number(newEmp.performance) || 85,
        skillGap: 'Initial Baseline Pending',
        status: 'On Track',
        training: 'Onboarding Assessment',
      },
      ...prev,
    ]);
    setNewEmp({ name: '', role: '', department: 'IT', performance: '85.0' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-5">
      {/* Training Priority Overview: Who needs more training and in which subject */}
      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
                Employees Needing More Training
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ranked by skill gap severity, showing each person and the exact subject needing training
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
            {trainingPriorityList.length} Employees Flagged
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {trainingPriorityList.slice(0, 4).map((emp, idx) => {
            const priority = getTrainingPriority(emp);
            const subject = parseGapSubject(emp.skillGap);
            const gap = parseGapPercent(emp.skillGap);
            return (
              <div
                key={emp.id}
                className="dashboard-card-hover rounded-xl bg-slate-50/80 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#0D9488] dark:text-[#2DD4BF] uppercase tracking-wider">
                    Priority #{idx + 1}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold border ${priority.badge}`}
                  >
                    {gap > 0 ? `-${gap}% gap` : priority.label}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0B1B3B] dark:text-white truncate">
                    {emp.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {emp.department} • {emp.performance}% score
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
                  <p className="text-slate-500 dark:text-slate-400">Subject Needing Training:</p>
                  <p className="font-semibold text-[#0B1B3B] dark:text-[#2DD4BF] mt-0.5 truncate">
                    {subject}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...DEPARTMENT_PERFORMANCE.map((d) => d.name)].map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`px-3.5 py-1.5 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${deptFilter === dept
                ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488]'
                : 'bg-white dark:bg-[#0B1528] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#0D9488]/50'
                }`}
            >
              {dept}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyNeedsTraining((prev) => !prev)}
            className={`px-3.5 py-1.5 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer border ${onlyNeedsTraining
              ? 'bg-[#0D9488] text-white border-[#0D9488]'
              : 'bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border-[#CCFBF1] dark:border-[#0D9488]/30 hover:border-[#0D9488]'
              }`}
          >
            Needs More Training ({trainingPriorityList.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowAdd((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[13px] font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Add Employee
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAddEmployee}
          className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={newEmp.name}
              onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
              placeholder="Enter full name"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081020] text-[#0B1B3B] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Role *
            </label>
            <input
              type="text"
              required
              value={newEmp.role}
              onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
              placeholder="e.g. Data Analyst"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081020] text-[#0B1B3B] dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Department
            </label>
            <select
              value={newEmp.department}
              onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081020] text-[#0B1B3B] dark:text-white"
            >
              {DEPARTMENT_PERFORMANCE.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Score (%)
            </label>
            <input
              type="number"
              min="50"
              max="100"
              step="0.1"
              value={newEmp.performance}
              onChange={(e) => setNewEmp({ ...newEmp, performance: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081020] text-[#0B1B3B] dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="py-2 px-4 rounded-xl text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] cursor-pointer"
          >
            Save Record
          </button>
        </form>
      )}

      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-3.5 px-5">Employee</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Performance</th>
                <th className="py-3.5 px-4">Subject Needing Training</th>
                <th className="py-3.5 px-4">Training Priority</th>
                <th className="py-3.5 px-5">Assigned Training</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {filtered.map((emp) => {
                const priority = getTrainingPriority(emp);
                return (
                  <tr
                    key={emp.id}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-4 px-5 whitespace-nowrap">
                      <p className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
                        {emp.name}{' '}
                        <span className="text-xs font-normal text-slate-400">({emp.id})</span>
                      </p>
                      <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">{emp.role}</p>
                    </td>
                    <td className="py-4 px-4 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200 whitespace-nowrap">
                      {emp.department}
                    </td>
                    <td className="py-4 px-4 text-[15px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums whitespace-nowrap">
                      {emp.performance}%
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-700 dark:text-slate-200 whitespace-nowrap font-medium">
                      {emp.skillGap}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${priority.badge}`}
                      >
                        {priority.label}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {emp.training}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const REPORT_CARDS = [
  {
    id: 'r1',
    title: 'Q4 Workforce Performance & Readiness Summary',
    scope: 'All Departments • 1,248 Employees',
    updated: 'Generated Today',
  },
  {
    id: 'r2',
    title: 'Department Skill Gap Benchmark Audit',
    scope: 'IT, HR, Finance, Marketing, Sales',
    updated: 'Generated 2 days ago',
  },
  {
    id: 'r3',
    title: 'AI Training ROI & Completion Forecast',
    scope: '32 Active L&D Programs',
    updated: 'Generated Oct 28, 2026',
  },
];

export function ReportsView() {
  const [downloadedKey, setDownloadedKey] = useState(null);

  const handleExport = (reportId, format) => {
    if (format === 'excel') {
      exportReportAsExcel(reportId);
    } else {
      exportReportAsPdf(reportId);
    }
    setDownloadedKey(`${reportId}-${format}`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {REPORT_CARDS.map((rep) => {
        const isExcelDone = downloadedKey === `${rep.id}-excel`;
        const isPdfDone = downloadedKey === `${rep.id}-pdf`;

        return (
          <div
            key={rep.id}
            className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
          >
            <div className="space-y-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white leading-snug">
                {rep.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{rep.scope}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">{rep.updated}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleExport(rep.id, 'excel')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#0D9488]/15 hover:bg-[#CCFBF1] dark:hover:bg-[#0D9488]/25 border border-[#99F6E4] dark:border-[#0D9488]/35 transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  {isExcelDone ? 'Excel ✓' : 'Excel'}
                </button>
                <button
                  type="button"
                  onClick={() => handleExport(rep.id, 'pdf')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {isPdfDone ? 'PDF ✓' : 'PDF'}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const PROFILE_DEPARTMENTS = ['IT', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations'];

function compressAvatarFile(file, callback) {
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    const img = new Image();
    img.onload = () => {
      const maxDim = 720;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.88));
      } else {
        callback(dataUrl);
      }
    };
    img.onerror = () => callback(dataUrl);
    img.src = dataUrl;
  };
  reader.readAsDataURL(file);
}

export function ProfilePhotoModal({ open, photoUrl, name, onClose }) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open || !photoUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Full profile photo"
      onClick={onClose}
    >
      <div
        className="relative max-w-[92vw] max-h-[88vh] flex flex-col items-center gap-3 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#0B1B3B] text-white border border-white/20 shadow-lg flex items-center justify-center hover:bg-[#132852] cursor-pointer"
          aria-label="Close full photo"
        >
          <X className="w-4 h-4" />
        </button>
        <img
          src={photoUrl}
          alt={name || 'Profile photo'}
          className="max-w-[90vw] max-h-[80vh] w-auto h-auto rounded-2xl object-contain shadow-2xl border border-white/15 bg-black/30"
        />
        {name && (
          <span className="px-3.5 py-1 rounded-full bg-[#0B1B3B]/90 text-white text-xs font-medium border border-white/15">
            {name}
          </span>
        )}
      </div>
    </div>
  );
}

export function SettingsView({
  darkMode,
  onToggleDarkMode,
  adminUser,
  onUpdateUser,
  onViewPhoto,
}) {
  const isEmployee = adminUser?.role === 'employee';
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    fullName: adminUser?.fullName || (isEmployee ? 'Rohan Kulkarni' : 'Priya Nair'),
    jobTitle: adminUser?.jobTitle || (isEmployee ? 'Senior Cloud Engineer' : 'HR Admin'),
    email: adminUser?.email || (isEmployee ? 'rohan.k@northstar.io' : 'priya.nair@northstar.io'),
    department: adminUser?.department || (isEmployee ? 'IT' : 'HR'),
    employeeId: adminUser?.employeeId || (isEmployee ? 'EMP-1088' : 'EMP-1042'),
    phone: adminUser?.phone || '',
    location: adminUser?.location || '',
    bio: adminUser?.bio || '',
    avatarUrl: adminUser?.avatarUrl || '',
  });
  const [profileSaved, setProfileSaved] = useState(false);

  const [aiAlerts, setAiAlerts] = useState(true);
  const [threshold, setThreshold] = useState('80');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile({
      fullName: adminUser?.fullName || (isEmployee ? 'Rohan Kulkarni' : 'Priya Nair'),
      jobTitle: adminUser?.jobTitle || (isEmployee ? 'Senior Cloud Engineer' : 'HR Admin'),
      email: adminUser?.email || (isEmployee ? 'rohan.k@northstar.io' : 'priya.nair@northstar.io'),
      department: adminUser?.department || (isEmployee ? 'IT' : 'HR'),
      employeeId: adminUser?.employeeId || (isEmployee ? 'EMP-1088' : 'EMP-1042'),
      phone: adminUser?.phone || '',
      location: adminUser?.location || '',
      bio: adminUser?.bio || '',
      avatarUrl: adminUser?.avatarUrl || '',
    });
    setProfileSaved(false);
  }, [adminUser, isEmployee]);

  const initials = (profile.fullName || 'User')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    compressAvatarFile(file, (nextUrl) => {
      setProfile((prev) => {
        const updated = { ...prev, avatarUrl: nextUrl };
        onUpdateUser?.(updated);
        return updated;
      });
      setProfileSaved(true);
    });
    e.target.value = '';
  };

  const handleRemovePhoto = () => {
    setProfile((prev) => {
      const updated = { ...prev, avatarUrl: '' };
      onUpdateUser?.(updated);
      return updated;
    });
    setProfileSaved(true);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    onUpdateUser?.(profile);
    setProfileSaved(true);
  };

  const fieldClass =
    'w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]';

  return (
    <div className="max-w-3xl space-y-6">
      {/* Profile Settings Card (Same for both HR Admin and Employee) */}
      <form
        onSubmit={handleProfileSave}
        className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-6 space-y-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
      >
        <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
                Profile Settings
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Update your photo, name, role details, and personal bio.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
            {isEmployee ? 'Employee' : 'HR Admin'}
          </span>
        </div>

        {/* Profile Photo Upload from Gallery / Folder */}
        <div className="flex flex-wrap items-center gap-5">
          {profile.avatarUrl ? (
            <button
              type="button"
              onClick={() => onViewPhoto?.(profile.avatarUrl)}
              className="relative group rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer shrink-0"
              aria-label="View full profile photo"
              title="Click to view full photo"
            >
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="w-20 h-20 rounded-full object-cover ring-2 ring-[#CCFBF1] dark:ring-[#0D9488]/40 group-hover:opacity-90 transition-opacity"
              />
            </button>
          ) : (
            <div className="w-20 h-20 rounded-full bg-[#0B1B3B] dark:bg-[#0D9488] text-white text-xl font-bold flex items-center justify-center ring-2 ring-[#CCFBF1] dark:ring-[#0D9488]/30 shrink-0">
              {initials}
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
              Profile Photo
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
                {profile.avatarUrl ? 'Change Photo' : 'Add Photo from Gallery / Folder'}
              </button>
              {profile.avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove
                </button>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {profile.avatarUrl
                ? 'Click your photo to view full size, or choose another from your gallery or folder.'
                : 'Supports PNG, JPG, or WEBP selected from your gallery or folder.'}
            </p>
          </div>
        </div>

        {/* Profile Editor Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={profile.fullName}
              onChange={(e) => {
                setProfile({ ...profile, fullName: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="Enter full name"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Job Title / Role *
            </label>
            <input
              type="text"
              required
              value={profile.jobTitle}
              onChange={(e) => {
                setProfile({ ...profile, jobTitle: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="Enter job title"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Work Email *
            </label>
            <input
              type="email"
              required
              value={profile.email}
              onChange={(e) => {
                setProfile({ ...profile, email: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="Enter work email"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Department
            </label>
            <select
              value={profile.department}
              onChange={(e) => {
                setProfile({ ...profile, department: e.target.value });
                setProfileSaved(false);
              }}
              className={fieldClass}
            >
              {PROFILE_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Employee ID
            </label>
            <input
              type="text"
              value={profile.employeeId}
              onChange={(e) => {
                setProfile({ ...profile, employeeId: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="e.g. EMP-1088"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => {
                setProfile({ ...profile, phone: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="+91 98000 00000"
              className={fieldClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Location / City
            </label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => {
                setProfile({ ...profile, location: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="Bengaluru, India"
              className={fieldClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Profile Bio / Notes Editor
            </label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => {
                setProfile({ ...profile, bio: e.target.value });
                setProfileSaved(false);
              }}
              placeholder="Add a short summary about your role, goals, or focus areas..."
              className={`${fieldClass} resize-none`}
            />
          </div>
        </div>

        <div className="pt-1 flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] transition-colors cursor-pointer"
          >
            {profileSaved ? 'Profile Saved ✓' : 'Save Profile'}
          </button>
        </div>
      </form>

      {/* Workspace Preferences Card */}
      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-6 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-semibold text-[#0B1B3B] dark:text-white">
            {isEmployee ? 'Employee Workspace Preferences' : 'HR Admin & Workspace Preferences'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configure theme appearance and AI skill-gap alert thresholds.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[13px] font-semibold text-[#0B1B3B] dark:text-white">
              Interface Appearance
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Switch between light and deep-navy dark mode.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0B1B3B] dark:text-white bg-slate-50 dark:bg-[#081020] cursor-pointer"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-[#2DD4BF]" /> : <Moon className="w-3.5 h-3.5" />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-[13px] font-semibold text-[#0B1B3B] dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
              Automated AI Skill-Gap Alerts
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isEmployee
                ? 'Notify when your personal skill readiness falls below benchmark.'
                : 'Notify HR admins when department readiness falls below benchmark.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAiAlerts((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${aiAlerts
              ? 'bg-[#0D9488] text-white'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
          >
            {aiAlerts ? 'Enabled' : 'Paused'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-[13px] font-semibold text-[#0B1B3B] dark:text-white">
              Minimum Performance Benchmark (%)
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Flag roles below this score for targeted training recommendations.
            </p>
          </div>
          <input
            type="number"
            min="60"
            max="95"
            value={threshold}
            onChange={(e) => {
              setThreshold(e.target.value);
              setSaved(false);
            }}
            className="w-20 px-3 py-1.5 text-xs font-semibold text-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#081020] text-[#0B1B3B] dark:text-white"
          />
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => setSaved(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] cursor-pointer"
          >
            {saved ? 'Preferences Saved ✓' : 'Save Preferences'}
          </button>
        </div>
      </div>
    </div>
  );
}
