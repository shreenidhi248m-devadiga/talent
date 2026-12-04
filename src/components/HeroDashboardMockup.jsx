import React, { useState } from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';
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
  } = HERO_DASHBOARD_DATA;

  const width = 320;
  const height = 112;
  const padL = 28;
  const padR = 12;
  const padT = 14;
  const padB = 20;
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
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1528] shadow-[0_20px_50px_-20px_rgba(11,27,59,0.14)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.55)] overflow-hidden">
      {/* Minimal Header */}
      <div className="px-5 py-3.5 bg-slate-50/80 dark:bg-[#081020] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#0B1B3B] dark:text-white">
          Workforce Overview
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
          <Sparkles className="w-3 h-3" />
          AI Insights Active
        </span>
      </div>

      <div className="p-5 space-y-5">
        {/* Top 2 Summary Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#081020] p-4">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Workforce Score
            </span>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B3B] dark:text-white tabular-nums">
                {performanceScore}
              </span>
              <span className="text-xs text-slate-400">/ 100</span>
            </div>
            <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
              <TrendingUp className="w-3.5 h-3.5" />
              {performanceDelta} vs last cycle
            </span>
          </div>

          <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-[#081020] p-4">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Role Skill Readiness
            </span>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B3B] dark:text-white tabular-nums">
                {skillCoverage}%
              </span>
            </div>
            <span className="mt-1.5 block text-xs text-slate-500 dark:text-slate-400">
              Across core competencies
            </span>
          </div>
        </div>

        {/* Clean Trend Chart */}
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#0B1B3B] dark:text-white">
              Performance Trend
            </span>
            <span className="text-[11px] font-medium tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
              {activePoint.label}: {activePoint.score}% ({activeDelta >= 0 ? `+${activeDelta}` : activeDelta}%)
            </span>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-[112px] overflow-visible"
            role="img"
            aria-label="Workforce performance trend chart"
          >
            <defs>
              <linearGradient id="heroSimpleGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0D9488" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
              </linearGradient>
            </defs>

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
                    className="text-slate-200 dark:text-slate-800"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 6}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-slate-400 text-[9px] tabular-nums"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            <path
              d={targetLinePath}
              fill="none"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-600"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <path d={areaPath} fill="url(#heroSimpleGrad)" />
            <path
              d={linePath}
              fill="none"
              stroke="#0D9488"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {scoreCoords.map((c, idx) => {
              const isActive = idx === activeIdx;
              return (
                <g
                  key={c.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={isActive ? 4 : 2.5}
                    fill={isActive ? '#0B1B3B' : '#0D9488'}
                    className={isActive ? 'dark:fill-[#2DD4BF]' : ''}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <text
                    x={c.x}
                    y={height - 3}
                    textAnchor="middle"
                    className={`text-[9.5px] font-medium ${
                      isActive
                        ? 'fill-[#0B1B3B] dark:fill-white font-semibold'
                        : 'fill-slate-400'
                    }`}
                  >
                    {c.label}
                  </text>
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

        {/* Clean Skill Readiness Bars */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <span>Core Competency Coverage</span>
            <span>Current / Target</span>
          </div>
          {skillOverview.slice(0, 3).map((item) => (
            <div key={item.skill} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#0B1B3B] dark:text-slate-200">
                  {item.skill}
                </span>
                <span className="tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                  <strong className="text-[#0B1B3B] dark:text-white font-semibold">
                    {item.current}%
                  </strong>{' '}
                  / {item.target}%
                </span>
              </div>
              <div className="relative h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0D9488] dark:bg-[#14B8A6]"
                  style={{ width: `${item.current}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#0B1B3B] dark:bg-white"
                  style={{ left: `${item.target}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
