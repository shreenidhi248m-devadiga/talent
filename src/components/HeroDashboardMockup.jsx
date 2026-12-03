import React from 'react';
import {
  TrendingUp,
  Sparkles,
  AlertCircle,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { HERO_DASHBOARD_DATA } from '../data/analyticsData';

export function HeroDashboardMockup() {
  const {
    performanceScore,
    performanceDelta,
    skillCoverage,
    trendPoints,
    skillOverview,
    skillGaps,
    trainingRecommendations,
  } = HERO_DASHBOARD_DATA;

  // Compute SVG polyline coordinates for Performance Trends
  const width = 260;
  const height = 74;
  const minVal = 76;
  const maxVal = 90;
  const coords = trendPoints.map((pt, idx) => {
    const x = 8 + (idx / (trendPoints.length - 1)) * (width - 16);
    const y = height - 10 - ((pt.score - minVal) / (maxVal - minVal)) * (height - 20);
    return { x, y, ...pt };
  });
  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height} L ${coords[0].x} ${height} Z`;

  return (
    <div className="relative rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-15px_rgba(11,27,59,0.12)] overflow-hidden">
      {/* Window Top Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/80">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="ml-2 text-[11px] font-medium text-slate-500">
            TalentMetric Executive Intelligence
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
          AI Model Active
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="p-4 sm:p-5 space-y-4 bg-[#F8FAFC]/50">
        {/* Top Row: Performance Score + Performance Trends */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {/* Workforce Performance Score */}
          <div className="sm:col-span-5 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Workforce Score
              </span>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#0F766E] bg-[#F0FDFA] px-1.5 py-0.5 rounded-md border border-[#CCFBF1]">
                <TrendingUp className="w-3 h-3" />
                {performanceDelta}
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight text-[#0B1B3B] tabular-nums">
                {performanceScore}
              </span>
              <span className="text-xs font-medium text-slate-400">/ 100</span>
            </div>
            <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
              <span className="text-slate-500">Role Skill Readiness</span>
              <span className="font-semibold text-[#0B1B3B] tabular-nums">{skillCoverage}%</span>
            </div>
          </div>

          {/* Performance Trends */}
          <div className="sm:col-span-7 rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Performance Trends
              </span>
              <span className="text-[11px] text-slate-400 font-medium">May – Oct</span>
            </div>
            <div className="w-full overflow-hidden">
              <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[76px]" aria-label="Performance trend chart">
                <defs>
                  <linearGradient id="heroTrendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Horizontal subtle grid lines */}
                <line x1="8" y1="18" x2={width - 8} y2="18" stroke="#F1F5F9" strokeWidth="1" />
                <line x1="8" y1="42" x2={width - 8} y2="42" stroke="#F1F5F9" strokeWidth="1" />
                <path d={areaPath} fill="url(#heroTrendGrad)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {coords.map((c, idx) => (
                  <circle
                    key={c.label}
                    cx={c.x}
                    cy={c.y}
                    r={idx === coords.length - 1 ? 3.5 : 2.2}
                    fill={idx === coords.length - 1 ? '#0B1B3B' : '#0D9488'}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
            </div>
            <div className="flex justify-between px-1 text-[10px] font-medium text-slate-400">
              {trendPoints.map((pt) => (
                <span key={pt.label}>{pt.label}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Row: Employee Skill Overview */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Employee Skill Overview
            </span>
            <span className="text-[11px] text-slate-500 flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#0B1B3B]" /> Current
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-xs bg-[#0D9488]" /> Target
              </span>
            </span>
          </div>
          <div className="space-y-2.5">
            {skillOverview.map((item) => (
              <div key={item.skill} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">{item.skill}</span>
                  <span className="tabular-nums text-[11px] font-medium text-slate-500">
                    <strong className="text-[#0B1B3B] font-semibold">{item.current}%</strong> / {item.target}%
                  </span>
                </div>
                <div className="relative h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0B1B3B]"
                    style={{ width: `${item.current}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#0D9488]"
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
          <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Skill Gap Analysis
              </span>
              <AlertCircle className="w-3.5 h-3.5 text-[#0D9488]" />
            </div>
            <div className="space-y-2">
              {skillGaps.map((gap) => (
                <div
                  key={gap.skill}
                  className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-semibold text-[#0B1B3B] truncate">{gap.skill}</p>
                    <p className="text-[11px] text-slate-500 truncate">{gap.role}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-[#0B1B3B] bg-white px-2 py-0.5 rounded-md border border-slate-200 tabular-nums">
                    {gap.gap}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Training Recommendations */}
          <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#0D9488]" />
                AI Training Match
              </span>
              <GraduationCap className="w-3.5 h-3.5 text-[#0B1B3B]" />
            </div>
            <div className="space-y-2">
              {trainingRecommendations.map((rec) => (
                <div
                  key={rec.title}
                  className="p-2 rounded-lg bg-[#F0FDFA]/60 border border-[#CCFBF1]/80 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0B1B3B] truncate flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#0D9488] shrink-0" />
                      {rec.title}
                    </p>
                    <p className="text-[11px] text-slate-600 truncate mt-0.5">{rec.audience}</p>
                  </div>
                  <span className="shrink-0 inline-flex items-center text-[10px] font-semibold text-[#0F766E] whitespace-nowrap">
                    {rec.impact}
                    <ArrowUpRight className="w-3 h-3 ml-0.5" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
