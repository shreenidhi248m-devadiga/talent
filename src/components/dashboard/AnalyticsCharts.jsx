import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  DEPARTMENT_PERFORMANCE,
  PERFORMANCE_TRENDS,
  SKILL_GAP_DISTRIBUTION,
  TRAINING_PROGRESS_BY_DEPT,
} from '../../data/dashboardData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function AnalyticsCharts({ darkMode = false }) {
  const tickColor = darkMode ? '#94A3B8' : '#64748B';
  const gridColor = darkMode ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.06)';
  const legendColor = darkMode ? '#CBD5E1' : '#334155';

  // 1. Employee Performance by Department
  const deptBarData = {
    labels: DEPARTMENT_PERFORMANCE.map((d) => d.name),
    datasets: [
      {
        label: 'Avg Score (%)',
        data: DEPARTMENT_PERFORMANCE.map((d) => d.avgPerformance),
        backgroundColor: DEPARTMENT_PERFORMANCE.map((d) =>
          d.avgPerformance >= 87
            ? '#14B8A6'
            : darkMode
            ? '#335C9E'
            : '#0B1B3B'
        ),
        borderRadius: 8,
        barThickness: 30,
      },
    ],
  };

  const deptBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0B1B3B',
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          label: (ctx) => ` ${ctx.parsed.y}%`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: tickColor, font: { size: 11, weight: '600' } },
      },
      y: {
        min: 70,
        max: 96,
        grid: { color: gridColor },
        ticks: {
          color: tickColor,
          font: { size: 11 },
          callback: (v) => `${v}%`,
        },
      },
    },
  };

  // 2. Workforce Performance Trends
  const trendLineData = {
    labels: PERFORMANCE_TRENDS.labels,
    datasets: [
      {
        label: 'Actual',
        data: PERFORMANCE_TRENDS.actual,
        borderColor: '#14B8A6',
        backgroundColor: darkMode
          ? 'rgba(20, 184, 166, 0.16)'
          : 'rgba(13, 148, 136, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 3.5,
        pointBackgroundColor: '#14B8A6',
        pointBorderColor: darkMode ? '#0B1528' : '#FFFFFF',
        pointBorderWidth: 2,
        borderWidth: 2.5,
      },
      {
        label: 'Target',
        data: PERFORMANCE_TRENDS.target,
        borderColor: darkMode ? '#94A3B8' : '#0B1B3B',
        borderDash: [5, 5],
        tension: 0.25,
        pointRadius: 0,
        borderWidth: 1.5,
        fill: false,
      },
    ],
  };

  const trendLineOptions = {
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
      tooltip: {
        backgroundColor: '#0B1B3B',
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: tickColor, font: { size: 11 } },
      },
      y: {
        min: 76,
        max: 90,
        grid: { color: gridColor },
        ticks: {
          color: tickColor,
          font: { size: 11 },
          callback: (v) => `${v}%`,
        },
      },
    },
  };

  // 3. Skill Gap Distribution
  const gapDoughnutData = {
    labels: SKILL_GAP_DISTRIBUTION.labels,
    datasets: [
      {
        data: SKILL_GAP_DISTRIBUTION.counts,
        backgroundColor: [
          '#14B8A6',
          darkMode ? '#2B4C85' : '#0B1B3B',
          '#5EEAD4',
          '#64748B',
        ],
        borderColor: darkMode ? '#0B1528' : '#FFFFFF',
        borderWidth: 2,
      },
    ],
  };

  const gapDoughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: legendColor,
          boxWidth: 8,
          boxHeight: 8,
          padding: 14,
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
          label: (ctx) => ` ${ctx.label}: ${ctx.parsed}`,
        },
      },
    },
  };

  // 4. Employee Training Progress
  const trainingBarData = {
    labels: TRAINING_PROGRESS_BY_DEPT.labels,
    datasets: [
      {
        label: 'Completed',
        data: TRAINING_PROGRESS_BY_DEPT.completed,
        backgroundColor: '#14B8A6',
        borderRadius: 4,
      },
      {
        label: 'In Progress',
        data: TRAINING_PROGRESS_BY_DEPT.inProgress,
        backgroundColor: darkMode ? '#2B4C85' : '#0B1B3B',
        borderRadius: 4,
      },
      {
        label: 'Assigned',
        data: TRAINING_PROGRESS_BY_DEPT.assigned,
        backgroundColor: darkMode ? '#64748B' : '#CBD5E1',
        borderRadius: 4,
      },
    ],
  };

  const trainingBarOptions = {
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
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}%`,
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
        ticks: { color: tickColor, font: { size: 11, weight: '600' } },
      },
      y: {
        stacked: true,
        max: 100,
        grid: { color: gridColor },
        ticks: {
          color: tickColor,
          font: { size: 11 },
          callback: (v) => `${v}%`,
        },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
            Performance by Department
          </h3>
          <span className="text-[11px] font-medium text-slate-400">Q4 Avg</span>
        </div>
        <div className="h-56">
          <Bar data={deptBarData} options={deptBarOptions} />
        </div>
      </div>

      <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
            Workforce Performance Trends
          </h3>
          <span className="text-[11px] font-medium text-slate-400">Mar – Oct</span>
        </div>
        <div className="h-56">
          <Line data={trendLineData} options={trendLineOptions} />
        </div>
      </div>

      <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
            Skill Gap Distribution
          </h3>
          <span className="text-[11px] font-medium text-slate-400">1,248 Staff</span>
        </div>
        <div className="h-56">
          <Doughnut data={gapDoughnutData} options={gapDoughnutOptions} />
        </div>
      </div>

      <div className="dashboard-card-hover rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-800 p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-[15px] font-semibold text-[#0B1B3B] dark:text-white">
            Employee Training Progress
          </h3>
          <span className="text-[11px] font-medium text-slate-400">By Unit</span>
        </div>
        <div className="h-56">
          <Bar data={trainingBarData} options={trainingBarOptions} />
        </div>
      </div>
    </div>
  );
}
