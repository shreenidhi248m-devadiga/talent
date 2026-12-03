import React, { useState } from 'react';
import {
  Users,
  Award,
  AlertTriangle,
  GraduationCap,
  TrendingUp,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { DEPARTMENT_DATA } from '../data/analyticsData';
import { buildSmoothLinePath, buildSmoothAreaPath } from '../utils/chartGeometry';

const DEPARTMENT_KEYS = [
  { id: 'all', label: 'All Departments' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'product', label: 'Product & Design' },
  { id: 'revenue', label: 'Revenue & Sales' },
];

export function DashboardPreview() {
  const [selectedDept, setSelectedDept] = useState('all');
  const [timeframe, setTimeframe] = useState('6m');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const data = DEPARTMENT_DATA[selectedDept];
  const chartData =
    timeframe === '6m' ? data.monthlyPerformance6m : data.monthlyPerformance12m;

  // SVG Chart dimensions
  const svgW = 540;
  const svgH = 210;
  const padL = 36;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const minScore = 72;
  const maxScore = 94;

  const toX = (idx) =>
    padL + (idx / (chartData.length - 1)) * (svgW - padL - padR);
  const toY = (val) =>
    svgH - padB - ((val - minScore) / (maxScore - minScore)) * (svgH - padT - padB);

  const scorePoints = chartData.map((d, i) => ({
    x: toX(i),
    y: toY(d.score),
    ...d,
  }));
  const benchPoints = chartData.map((d, i) => ({
    x: toX(i),
    y: toY(d.benchmark),
  }));

  const scoreLine = buildSmoothLinePath(scorePoints);
  const benchLine = buildSmoothLinePath(benchPoints);
  const areaPath = buildSmoothAreaPath(scorePoints, svgH - padB);

  const yTicks = [75, 80, 85, 90];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Priority Gap':
        return 'bg-[#0B1B3B] dark:bg-slate-800 text-white border-[#0B1B3B] dark:border-slate-600';
      case 'Moderate Gap':
        return 'bg-slate-100 dark:bg-slate-800/70 text-[#0B1B3B] dark:text-slate-200 border-slate-300 dark:border-slate-600';
      case 'On Track':
        return 'bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border-[#CCFBF1] dark:border-[#0D9488]/30';
      default:
        return 'bg-[#F0FDFA] dark:bg-[#0D9488]/20 text-[#0F766E] dark:text-[#2DD4BF] border-[#99F6E4] dark:border-[#0D9488]/40';
    }
  };

  return (
    <section
      id="dashboard-preview"
      className="py-20 sm:py-24 bg-[#F8FAFC] dark:bg-[#081225] border-b border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              Interactive Analytics Preview
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
              Executive clarity across every team and skill.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Explore live workforce metrics, department performance benchmarks, and AI-prioritized
              training opportunities.
            </p>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-[#0D1A30] rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs self-start lg:self-auto">
            {DEPARTMENT_KEYS.map((dept) => {
              const active = selectedDept === dept.id;
              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => {
                    setSelectedDept(dept.id);
                    setHoveredIdx(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B1B3B] dark:bg-[#0D9488] text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {dept.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Enterprise Dashboard Frame */}
        <div className="rounded-2xl border-2 border-[#0B1B3B] dark:border-slate-500 bg-white dark:bg-[#0B1528] shadow-[0_20px_50px_-15px_rgba(11,27,59,0.14)] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)] overflow-hidden">
          {/* Top Bar */}
          <div className="px-5 sm:px-6 py-3.5 bg-slate-50/90 dark:bg-[#081020] border-b border-[#0B1B3B]/20 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span className="text-xs sm:text-sm font-semibold text-[#0B1B3B] dark:text-white">
                Workforce Intelligence Overview — {data.label}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
                Period:
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-0.5">
                <button
                  type="button"
                  onClick={() => setTimeframe('6m')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    timeframe === '6m'
                      ? 'bg-[#F0FDFA] dark:bg-[#0D9488]/20 text-[#0F766E] dark:text-[#2DD4BF]'
                      : 'text-slate-500 dark:text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white'
                  }`}
                >
                  6 Months
                </button>
                <button
                  type="button"
                  onClick={() => setTimeframe('12m')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    timeframe === '12m'
                      ? 'bg-[#F0FDFA] dark:bg-[#0D9488]/20 text-[#0F766E] dark:text-[#2DD4BF]'
                      : 'text-slate-500 dark:text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white'
                  }`}
                >
                  12 Months
                </button>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 lg:p-7 space-y-6 bg-[#F8FAFC]/40 dark:bg-[#070F1E]">
            {/* 4 KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Total Employees
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-[#0B1B3B] dark:text-slate-200">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <p className="mt-3 text-2xl sm:text-3xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  {data.totalEmployees}
                </p>
                <p className="mt-1 text-xs text-[#0F766E] dark:text-[#2DD4BF] font-medium">
                  {data.employeeDelta}
                </p>
              </div>

              <div className="rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Average Performance Score
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
                    <Award className="w-4 h-4" />
                  </div>
                </div>
                <p className="mt-3 text-2xl sm:text-3xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  {data.avgPerformance}
                </p>
                <p className="mt-1 text-xs text-[#0F766E] dark:text-[#2DD4BF] font-medium inline-flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {data.performanceDelta}
                </p>
              </div>

              <div className="rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Skills Requiring Improvement
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-[#0B1B3B] dark:text-slate-200">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                </div>
                <p className="mt-3 text-2xl sm:text-3xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  {data.skillsToImprove}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {data.skillsSubtext}
                </p>
              </div>

              <div className="rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Training Recommendations
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center text-[#0D9488] dark:text-[#2DD4BF]">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                </div>
                <p className="mt-3 text-2xl sm:text-3xl font-bold text-[#0B1B3B] dark:text-white tabular-nums">
                  {data.trainingRecommendations}
                </p>
                <p className="mt-1 text-xs text-[#0F766E] dark:text-[#2DD4BF] font-medium">
                  {data.trainingSubtext}
                </p>
              </div>
            </div>

            {/* Middle Row: Employee Performance Chart + Department-wise Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Employee Performance Chart */}
              <div className="lg:col-span-7 rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                      Employee Performance Chart
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Composite index vs. role target benchmark
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
                      Actual Score
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-3 h-0.5 border-t-2 border-dashed border-[#0B1B3B]/50 dark:border-slate-400/70" />
                      Benchmark
                    </span>
                  </div>
                </div>

                <div className="relative w-full">
                  <svg
                    viewBox={`0 0 ${svgW} ${svgH}`}
                    className="w-full h-auto overflow-visible"
                    role="img"
                    aria-label="Employee performance trend chart"
                  >
                    <defs>
                      <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Grid Lines & Y-Axis Labels */}
                    {yTicks.map((tick) => {
                      const y = toY(tick);
                      return (
                        <g key={tick}>
                          <line
                            x1={padL}
                            y1={y}
                            x2={svgW - padR}
                            y2={y}
                            stroke="currentColor"
                            strokeDasharray="3 4"
                            className="text-slate-200 dark:text-slate-700/80"
                            strokeWidth="1"
                          />
                          <text
                            x={padL - 8}
                            y={y + 3.5}
                            textAnchor="end"
                            className="fill-slate-400 text-[10px] tabular-nums"
                          >
                            {tick}%
                          </text>
                        </g>
                      );
                    })}

                    {/* Benchmark dashed line */}
                    <path
                      d={benchLine}
                      fill="none"
                      stroke="currentColor"
                      className="text-[#0B1B3B]/35 dark:text-slate-400/50"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />

                    {/* Area + Actual Score line */}
                    <path d={areaPath} fill="url(#dashAreaGrad)" />
                    <path
                      d={scoreLine}
                      fill="none"
                      stroke="#0D9488"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Data Points + Interactive Column Hover Targets */}
                    {scorePoints.map((pt, idx) => {
                      const isHovered = hoveredIdx === idx;
                      const variance = +(pt.score - pt.benchmark).toFixed(1);
                      return (
                        <g
                          key={pt.month}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className="cursor-pointer"
                        >
                          {isHovered && (
                            <>
                              <line
                                x1={pt.x}
                                y1={padT}
                                x2={pt.x}
                                y2={svgH - padB}
                                stroke="currentColor"
                                strokeDasharray="3 3"
                                className="text-slate-300 dark:text-slate-600"
                                strokeWidth="1"
                              />
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="10"
                                fill="#0D9488"
                                fillOpacity="0.16"
                              />
                            </>
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isHovered ? 5.5 : 3.8}
                            fill={isHovered ? '#0B1B3B' : '#0D9488'}
                            className={isHovered ? 'dark:fill-[#2DD4BF]' : ''}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                          />
                          <rect
                            x={pt.x - 36}
                            y={padT - 8}
                            width="72"
                            height={svgH - padT}
                            fill="transparent"
                          />

                          {/* X-Axis label */}
                          <text
                            x={pt.x}
                            y={svgH - 8}
                            textAnchor="middle"
                            className={`text-[11px] font-medium ${
                              isHovered
                                ? 'fill-[#0B1B3B] dark:fill-white font-semibold'
                                : 'fill-slate-500 dark:fill-slate-400'
                            }`}
                          >
                            {pt.month}
                          </text>

                          {/* Tooltip */}
                          {isHovered && (
                            <g
                              transform={`translate(${Math.min(
                                Math.max(pt.x - 54, padL),
                                svgW - 114
                              )}, ${Math.max(pt.y - 52, 2)})`}
                            >
                              <rect
                                width="108"
                                height="42"
                                rx="7"
                                fill="#0B1B3B"
                                stroke="#1E3A6E"
                                strokeWidth="1"
                              />
                              <text
                                x="54"
                                y="15"
                                textAnchor="middle"
                                className="fill-white text-[10px] font-semibold tabular-nums"
                              >
                                {pt.month}: {pt.score}% ({variance >= 0 ? `+${variance}` : variance}%)
                              </text>
                              <text
                                x="54"
                                y="30"
                                textAnchor="middle"
                                className="fill-[#5EEAD4] text-[9.5px] tabular-nums"
                              >
                                Target Benchmark: {pt.benchmark}%
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Department-wise Performance */}
              <div className="lg:col-span-5 rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                        Department-wise Performance
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Normalized score by unit headcount
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {data.departmentPerformance.map((dept) => (
                      <div key={dept.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-medium text-[#0B1B3B] dark:text-slate-200 truncate">
                              {dept.name}
                            </span>
                            <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                              ({dept.headcount})
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 tabular-nums">
                            <span className="text-[11px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                              {dept.change}
                            </span>
                            <span className="font-semibold text-[#0B1B3B] dark:text-white">
                              {dept.score}%
                            </span>
                          </div>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#0B1B3B] dark:bg-[#14B8A6] transition-all duration-300"
                            style={{ width: `${dept.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                    AI Variance Check
                  </span>
                  <span className="font-medium text-[#0B1B3B] dark:text-slate-200">
                    Balanced across units
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Workforce Skills Overview */}
            <div className="rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#0B1B3B] dark:text-white">
                    Workforce Skills Overview
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Role proficiency benchmarks and matched AI training recommendations
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Updated Oct Review Cycle
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <th className="py-3 px-5">Core Capability</th>
                      <th className="py-3 px-4">Current vs. Required</th>
                      <th className="py-3 px-4">Gap Status</th>
                      <th className="py-3 px-5">Recommended Training Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {data.skillsOverview.map((skill) => (
                      <tr
                        key={skill.name}
                        className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3.5 px-5 font-medium text-[#0B1B3B] dark:text-white whitespace-nowrap">
                          {skill.name}
                        </td>
                        <td className="py-3.5 px-4 min-w-[200px]">
                          <div className="flex items-center gap-3">
                            <div className="relative flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
                                style={{ width: `${skill.current}%` }}
                              />
                              <div
                                className="absolute top-0 bottom-0 w-0.5 bg-[#0B1B3B] dark:bg-white"
                                style={{ left: `${skill.required}%` }}
                                title={`Target: ${skill.required}%`}
                              />
                            </div>
                            <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400 shrink-0">
                              <strong className="text-[#0B1B3B] dark:text-white">
                                {skill.current}%
                              </strong>{' '}
                              / {skill.required}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusStyle(
                              skill.status
                            )}`}
                          >
                            {skill.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {skill.recommendation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* One Sample Employee Record View */}
            <div className="rounded-xl border border-[#0B1B3B]/25 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                    Sample Employee View
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Individual AI Assessment Record
                  </span>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
                  EMP-1042
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center text-xs">
                <div>
                  <p className="text-slate-400 text-[11px]">Employee Name</p>
                  <p className="font-semibold text-sm text-[#0B1B3B] dark:text-white mt-0.5">
                    Priya Nair
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">Bengaluru, India</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Job Title &amp; Department</p>
                  <p className="font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                    HR Manager
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">Human Resources</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Performance Score</p>
                  <p className="font-bold text-base text-[#0B1B3B] dark:text-white tabular-nums mt-0.5">
                    91.4%{' '}
                    <span className="text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                      (+3.8%)
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Identified Skill Gap</p>
                  <p className="font-semibold text-[#0B1B3B] dark:text-white mt-0.5">
                    Predictive Workforce Modeling
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">74% vs. 88% role target</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">AI Training Match</p>
                  <p className="font-semibold text-[#0F766E] dark:text-[#2DD4BF] mt-0.5">
                    People Analytics &amp; Forecasting Lab
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">Est. +11% readiness lift</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
