import React, { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  AlertCircle,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { HERO_DASHBOARD_DATA } from '../data/analyticsData';
import { buildSmoothLinePath, buildSmoothAreaPath } from '../utils/chartGeometry';

export function HeroDashboardMockup() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const {
    performanceScore,
    performanceDelta,
    skillCoverage,
    trendPoints,
    skillOverview,
    skillGaps,
    trainingRecommendations,
  } = HERO_DASHBOARD_DATA;

  // Chart geometry with Y-axis labels, gridlines, and benchmark line
  const width = 290;
  const height = 104;
  const padL = 26;
  const padR = 10;
  const padT = 14;
  const padB = 18;
  const minVal = 74;
  const maxVal = 91;

  const toX = (idx) => padL + (idx / (trendPoints.length - 1)) * (width - padL - padR);
  const toY = (val) =>
    height - padB - ((val - minVal) / (maxVal - minVal)) * (height - padT - padB);

  const scoreCoords = trendPoints.map((pt, idx) => ({
    x: toX(idx),
    y: toY(pt.score),
    ...pt,
  }));
  const targetCoords = trendPoints.map((pt, idx) => ({
    x: toX(idx),
    y: toY(pt.target),
  }));

  const linePath = buildSmoothLinePath(scoreCoords);
  const targetLinePath = buildSmoothLinePath(targetCoords);
  const areaPath = buildSmoothAreaPath(scoreCoords, height - padB);
  const yTicks = [76, 82, 88];

  const activeIdx = hoveredIdx !== null ? hoveredIdx : scoreCoords.length - 1;
  const activePoint = scoreCoords[activeIdx];
  const activeDelta = +(activePoint.score - activePoint.target).toFixed(1);

  return (
    <div className="relative rounded-2xl border-2 border-[#0B1B3B] dark:border-slate-500 bg-white dark:bg-[#0B1528] shadow-[0_20px_50px_-15px_rgba(11,27,59,0.18)] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
      {/* Window Top Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50/90 dark:bg-[#081020] border-b border-[#0B1B3B]/20 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400/70 dark:bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400/70 dark:bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400/70 dark:bg-slate-600" />
          </div>
          <span className="ml-2 text-[11px] font-medium text-slate-600 dark:text-slate-300">
            TalentMetric Executive Intelligence
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#99F6E4] dark:border-[#0D9488]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
          AI Model Active
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="p-4 sm:p-5 space-y-3.5 bg-[#F8FAFC]/70 dark:bg-[#070F1E]">
        {/* Top Row: Performance Score + Professional Performance Trends Graph */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Workforce Performance Score */}
          <div className="sm:col-span-5 rounded-xl border border-[#0B1B3B]/30 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-3.5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Workforce Score
              </span>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#0D9488]/15 px-1.5 py-0.5 rounded-md border border-[#CCFBF1] dark:border-[#0D9488]/30">
                <TrendingUp className="w-3 h-3" />
                {performanceDelta}
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-[#0B1B3B] dark:text-white tabular-nums">
                {performanceScore}
              </span>
              <span className="text-xs font-medium text-slate-400">/ 100</span>
            </div>
            <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 dark:text-slate-400">Role Skill Readiness</span>
              <span className="font-semibold text-[#0B1B3B] dark:text-slate-100 tabular-nums">
                {skillCoverage}%
              </span>
            </div>
          </div>

          {/* Performance Trends Graph */}
          <div className="sm:col-span-7 rounded-xl border border-[#0B1B3B]/30 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-3.5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Performance Trends
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                  Score
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-0 border-t border-dashed border-[#0B1B3B]/60 dark:border-slate-400" />
                  Target
                </span>
              </div>
            </div>

            <div className="w-full">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-[96px] overflow-visible"
                role="img"
                aria-label="Workforce performance trends chart comparing actual score against target"
              >
                <defs>
                  <linearGradient id="heroTrendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.24" />
                    <stop offset="75%" stopColor="#0D9488" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines + Y-Axis Scale */}
                {yTicks.map((tick) => {
                  const y = toY(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={width - padR}
                        y2={y}
                        stroke="currentColor"
                        strokeDasharray="2 3"
                        className="text-slate-200 dark:text-slate-700/80"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 5}
                        y={y + 3}
                        textAnchor="end"
                        className="fill-slate-400 text-[8.5px] tabular-nums"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Target Benchmark Line */}
                <path
                  d={targetLinePath}
                  fill="none"
                  stroke="currentColor"
                  className="text-[#0B1B3B]/40 dark:text-slate-400/55"
                  strokeWidth="1.25"
                  strokeDasharray="3 3"
                />

                {/* Smooth Area + Main Curve */}
                <path d={areaPath} fill="url(#heroTrendGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Crosshair guide for active point */}
                <line
                  x1={activePoint.x}
                  y1={padT}
                  x2={activePoint.x}
                  y2={height - padB}
                  stroke="currentColor"
                  className="text-slate-300 dark:text-slate-600"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />

                {/* Interactive Column Hit Zones & Points */}
                {scoreCoords.map((c, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <g
                      key={c.label}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={c.x}
                          cy={c.y}
                          r="6"
                          fill="#0D9488"
                          fillOpacity="0.18"
                        />
                      )}
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r={isActive ? 3.5 : 2.3}
                        fill={isActive ? '#0B1B3B' : '#0D9488'}
                        className={isActive ? 'dark:fill-[#2DD4BF]' : ''}
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                      />
                      {/* Month label */}
                      <text
                        x={c.x}
                        y={height - 3}
                        textAnchor="middle"
                        className={`text-[9px] font-medium ${
                          isActive
                            ? 'fill-[#0B1B3B] dark:fill-white font-semibold'
                            : 'fill-slate-400'
                        }`}
                      >
                        {c.label}
                      </text>
                      {/* Wide hit area */}
                      <rect
                        x={c.x - 18}
                        y={padT - 6}
                        width="36"
                        height={height - padT}
                        fill="transparent"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Active Data Point Summary Strip */}
            <div className="mt-1 pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px]">
              <span className="text-slate-500 dark:text-slate-400">
                <strong className="text-[#0B1B3B] dark:text-white font-semibold">
                  {activePoint.label}:
                </strong>{' '}
                <span className="tabular-nums">{activePoint.score}%</span>
              </span>
              <span
                className={`font-semibold tabular-nums ${
                  activeDelta >= 0
                    ? 'text-[#0F766E] dark:text-[#2DD4BF]'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {activeDelta >= 0 ? `+${activeDelta}%` : `${activeDelta}%`} vs. {activePoint.target}% target
              </span>
            </div>
          </div>
        </div>

        {/* Middle Row: Employee Skill Overview */}
        <div className="rounded-xl border border-[#0B1B3B]/30 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-3.5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Employee Skill Overview
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#0B1B3B] dark:bg-slate-200" /> Current
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#0D9488] dark:bg-[#2DD4BF]" /> Target
              </span>
            </span>
          </div>
          <div className="space-y-2.5">
            {skillOverview.map((item) => (
              <div key={item.skill} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {item.skill}
                  </span>
                  <span className="tabular-nums text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <strong className="text-[#0B1B3B] dark:text-white font-semibold">
                      {item.current}%
                    </strong>{' '}
                    / {item.target}%
                  </span>
                </div>
                <div className="relative h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0B1B3B] dark:bg-slate-200"
                    style={{ width: `${item.current}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#0D9488] dark:bg-[#2DD4BF]"
                    style={{ left: `${item.target}%` }}
                    title={`Role benchmark: ${item.target}%`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Skill Gap Analysis + Training Recommendations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Skill Gap Analysis */}
          <div className="rounded-xl border border-[#0B1B3B]/30 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-3.5 shadow-2xs">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Skill Gap Analysis
              </span>
              <AlertCircle className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
            </div>
            <div className="space-y-2">
              {skillGaps.map((gap) => (
                <div
                  key={gap.skill}
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-700/80"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-semibold text-[#0B1B3B] dark:text-white truncate">
                      {gap.skill}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {gap.role}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-[#0B1B3B] dark:text-slate-100 bg-white dark:bg-[#0D1A30] px-2 py-0.5 rounded-md border border-slate-300 dark:border-slate-600 tabular-nums">
                    {gap.gap}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Training Recommendations */}
          <div className="rounded-xl border border-[#0B1B3B]/30 dark:border-slate-700 bg-white dark:bg-[#0D1A30] p-3.5 shadow-2xs">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#0D9488] dark:text-[#2DD4BF]" />
                AI Training Match
              </span>
              <GraduationCap className="w-3.5 h-3.5 text-[#0B1B3B] dark:text-slate-300" />
            </div>
            <div className="space-y-2">
              {trainingRecommendations.map((rec) => (
                <div
                  key={rec.title}
                  className="p-2 rounded-lg bg-[#F0FDFA]/70 dark:bg-[#0D9488]/10 border border-[#99F6E4]/80 dark:border-[#0D9488]/30 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0B1B3B] dark:text-white truncate flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                      <span className="truncate">{rec.title}</span>
                    </p>
                    <span className="shrink-0 inline-flex items-center text-[10px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                      {rec.impact}
                      <ArrowUpRight className="w-3 h-3 ml-0.5" />
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate pl-4">
                    {rec.audience}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
