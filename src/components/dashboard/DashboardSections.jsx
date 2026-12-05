import React, { useState, useEffect } from 'react';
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
  if (!training) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1B3B]/55 dark:bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header */}
        <div className="px-6 sm:px-7 py-5 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF] shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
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
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close training details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Uncluttered Body */}
        <div className="px-6 sm:px-7 py-6 space-y-6">
          {/* Concise Key Details Summary Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-slate-100 dark:border-slate-800 text-sm">
            <div>
              <p className="text-xs text-slate-400">Target</p>
              <p className="font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                {training.target}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Skill Gap</p>
              <p className="font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                {training.skill}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Schedule</p>
              <p className="font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                {training.duration}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Expected Impact</p>
              <p className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] mt-0.5">
                {training.estimatedLift}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
            {training.description}
          </p>

          {/* Clean Borderless Curriculum List */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Curriculum Modules
            </p>
            <ul className="space-y-2.5">
              {training.modules.map((mod, idx) => (
                <li
                  key={mod}
                  className="flex items-center gap-3 text-sm font-medium text-[#0B1B3B] dark:text-slate-200"
                >
                  <span className="w-6 h-6 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clean Footer */}
        <div className="px-6 sm:px-7 py-4 bg-slate-50/70 dark:bg-[#081020] border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
            {training.format}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-white cursor-pointer"
            >
              Close
            </button>
            {isApproved ? (
              <span className="px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40 select-none">
                <CheckCircle2 className="w-4 h-4" />
                Approved &amp; Assigned
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onApprove?.(training.id)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 bg-[#0B1B3B] hover:bg-[#132852] text-white dark:bg-[#0D9488] dark:hover:bg-[#0F766E]"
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

export function EmployeeManagementView({ searchQuery = '' }) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [employees, setEmployees] = useState(EMPLOYEES_DIRECTORY);
  const [showAdd, setShowAdd] = useState(false);
  const [newEmp, setNewEmp] = useState({
    name: '',
    role: '',
    department: 'IT',
    performance: '85.0',
  });

  const q = searchQuery.trim().toLowerCase();
  const filtered = employees.filter((e) => {
    const matchesDept = deptFilter === 'All' || e.department === deptFilter;
    const matchesQuery =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q) ||
      e.role.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...DEPARTMENT_PERFORMANCE.map((d) => d.name)].map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`px-3.5 py-1.5 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                deptFilter === dept
                  ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488]'
                  : 'bg-white dark:bg-[#0B1528] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#0D9488]/50'
              }`}
            >
              {dept}
            </button>
          ))}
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
                <th className="py-3.5 px-4">Identified Skill Gap</th>
                <th className="py-3.5 px-5">Assigned Training</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {filtered.map((emp) => (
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
                  <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {emp.skillGap}
                  </td>
                  <td className="py-4 px-5 text-sm font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {emp.training}
                  </td>
                </tr>
              ))}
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
            className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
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

export function SettingsView({ darkMode, onToggleDarkMode, adminUser }) {
  const [aiAlerts, setAiAlerts] = useState(true);
  const [threshold, setThreshold] = useState('80');
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-5">
      <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-6 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
            HR Admin &amp; Workspace Preferences
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configure theme appearance and AI skill-gap alert thresholds.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0B1B3B] dark:text-white">
              Signed-in User
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {adminUser?.fullName || 'Priya Nair'} • {adminUser?.email || 'priya.nair@northstar.io'}
            </p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
            {adminUser?.role === 'employee' ? 'Employee' : 'HR Admin'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-[#0B1B3B] dark:text-white">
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
            <p className="text-xs font-semibold text-[#0B1B3B] dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
              Automated AI Skill-Gap Alerts
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Notify HR admins when department readiness falls below benchmark.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAiAlerts((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              aiAlerts
                ? 'bg-[#0D9488] text-white'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {aiAlerts ? 'Enabled' : 'Paused'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-[#0B1B3B] dark:text-white">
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
