import React, { useState } from 'react';
import { Users, Award, AlertTriangle, GraduationCap } from 'lucide-react';
import { DEPARTMENT_DATA } from '../data/analyticsData';

const DEPARTMENT_KEYS = [
  { id: 'all', label: 'All Teams' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'product', label: 'Product' },
  { id: 'revenue', label: 'Revenue' },
];

export function DashboardPreview() {
  const [selectedDept, setSelectedDept] = useState('all');
  const data = DEPARTMENT_DATA[selectedDept];

  return (
    <section
      id="dashboard-preview"
      className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#081225] border-b border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              Analytics Preview
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
              Executive clarity across every department.
            </h2>
          </div>

          {/* Department Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#0D1A30] rounded-xl border border-slate-200 dark:border-slate-800 self-start md:self-auto">
            {DEPARTMENT_KEYS.map((dept) => {
              const active = selectedDept === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedDept(dept.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1B3B] dark:bg-[#0D9488] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-white'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Summary Frame */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1528] p-6 sm:p-8 space-y-6">
          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#081020] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Employees
                </span>
                <Users className="w-4 h-4 text-slate-400" />
              </div>
              <p className="mt-2.5 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                {data.totalEmployees}
              </p>
              <p className="mt-1 text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                {data.employeeDelta}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#081020] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Avg. Performance
                </span>
                <Award className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
              <p className="mt-2.5 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                {data.avgPerformance}
              </p>
              <p className="mt-1 text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                {data.performanceDelta}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#081020] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Skill Gaps
                </span>
                <AlertTriangle className="w-4 h-4 text-slate-400" />
              </div>
              <p className="mt-2.5 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                {data.skillsToImprove}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {data.skillsSubtext}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#081020] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Training Tracks
                </span>
                <GraduationCap className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              </div>
              <p className="mt-2.5 text-2xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                {data.trainingRecommendations}
              </p>
              <p className="mt-1 text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                {data.trainingSubtext}
              </p>
            </div>
          </div>

          {/* Clean Capability Benchmarks */}
          <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {data.skillsOverview.slice(0, 4).map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0B1B3B] dark:text-white">
                    {skill.name}
                  </span>
                  <span className="tabular-nums text-slate-500 dark:text-slate-400">
                    <strong className="text-[#0B1B3B] dark:text-white">{skill.current}%</strong> /{' '}
                    {skill.required}% target
                  </span>
                </div>
                <div className="relative h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6] transition-all duration-300"
                    style={{ width: `${skill.current}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#0B1B3B] dark:bg-white"
                    style={{ left: `${skill.required}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
