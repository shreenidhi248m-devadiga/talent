import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import {
  DEPARTMENT_PERFORMANCE,
  EMPLOYEES_DIRECTORY,
  TRAINING_RECOMMENDATIONS,
  KPI_SUMMARY,
} from '../data/dashboardData';

function getReportPayload(reportId) {
  switch (reportId) {
    case 'r2':
      return {
        fileName: 'talentmetric-department-skill-gap-audit',
        title: 'Department Skill Gap Benchmark Audit',
        subtitle: 'IT, HR, Finance, Marketing & Sales • Q4 Role Frameworks',
        headers: ['Department', 'Headcount', 'Avg Score', 'Gaps Flagged', 'Top Skill Gap', 'Status'],
        rows: DEPARTMENT_PERFORMANCE.map((d) => [
          d.name,
          String(d.totalEmployees),
          `${d.avgPerformance}%`,
          String(d.gapEmployees),
          d.topGap,
          d.skillGapStatus,
        ]),
      };

    case 'r3':
      return {
        fileName: 'talentmetric-ai-training-roi-forecast',
        title: 'AI Training ROI & Completion Forecast',
        subtitle: '32 Active L&D Programs • Role-Matched Recommendations',
        headers: ['Target', 'Skill Gap', 'Recommended Training Topic', 'Duration', 'Projected Lift'],
        rows: TRAINING_RECOMMENDATIONS.map((t) => [
          t.target,
          t.skill,
          t.topic,
          t.duration,
          t.estimatedLift,
        ]),
      };

    case 'r1':
    default:
      return {
        fileName: 'talentmetric-q4-workforce-summary',
        title: 'Q4 Workforce Performance & Readiness Summary',
        subtitle: 'All Departments • 1,248 Employees • TalentMetric AI Analytics',
        headers: ['ID', 'Employee Name', 'Role', 'Department', 'Score', 'Skill Gap', 'Status'],
        rows: EMPLOYEES_DIRECTORY.map((e) => [
          e.id,
          e.name,
          e.role,
          e.department,
          `${e.performance}%`,
          e.skillGap,
          e.status,
        ]),
      };
  }
}

export function exportReportAsExcel(reportId) {
  const payload = getReportPayload(reportId);
  const workbook = XLSX.utils.book_new();

  // Primary report sheet
  const sheetData = [
    [payload.title],
    [payload.subtitle],
    [`Exported: ${new Date().toLocaleDateString('en-US', { dateStyle: 'medium' })}`],
    [],
    payload.headers,
    ...payload.rows,
  ];
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  worksheet['!cols'] = payload.headers.map((h, i) => ({
    wch: Math.max(
      h.length + 4,
      ...payload.rows.map((r) => String(r[i] || '').length + 3),
      14
    ),
  }));
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');

  // KPI Overview summary sheet
  const kpiSheet = XLSX.utils.aoa_to_sheet([
    ['TalentMetric Executive KPI Summary'],
    [],
    ['Metric', 'Value', 'Trend / Note'],
    ...KPI_SUMMARY.map((k) => [k.label, k.value, k.delta]),
  ]);
  kpiSheet['!cols'] = [{ wch: 28 }, { wch: 16 }, { wch: 26 }];
  XLSX.utils.book_append_sheet(workbook, kpiSheet, 'KPI Overview');

  XLSX.writeFile(workbook, `${payload.fileName}.xlsx`);
}

export function exportReportAsPdf(reportId) {
  const payload = getReportPayload(reportId);
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;

  // Deep Navy Header Banner
  doc.setFillColor(11, 27, 59);
  doc.rect(0, 0, pageWidth, 84, 'F');

  // Teal Accent Strip
  doc.setFillColor(13, 148, 136);
  doc.rect(0, 84, pageWidth, 4, 'F');

  // Brand & Title
  doc.setTextColor(94, 234, 212);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('TALENTMETRIC • AI WORKFORCE ANALYTICS', margin, 28);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text(payload.title, margin, 52);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(payload.subtitle, margin, 70);

  // Generated Date (top right)
  const dateStr = new Date().toLocaleDateString('en-US', { dateStyle: 'medium' });
  doc.text(`Generated: ${dateStr}`, pageWidth - margin, 70, { align: 'right' });

  // Executive KPI Strip
  let y = 112;
  const cardW = (pageWidth - margin * 2 - 36) / 4;
  KPI_SUMMARY.forEach((kpi, idx) => {
    const x = margin + idx * (cardW + 12);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(x, y, cardW, 52, 6, 6, 'FD');

    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(kpi.label, x + 12, y + 18);

    doc.setTextColor(11, 27, 59);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text(kpi.value, x + 12, y + 38);
  });

  // Table Header
  y = 188;
  const tableWidth = pageWidth - margin * 2;
  const colCount = payload.headers.length;
  const colWidth = tableWidth / colCount;

  doc.setFillColor(11, 27, 59);
  doc.rect(margin, y, tableWidth, 26, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);

  payload.headers.forEach((header, idx) => {
    doc.text(header, margin + idx * colWidth + 10, y + 17);
  });

  // Table Rows
  y += 26;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  payload.rows.forEach((row, rIdx) => {
    if (rIdx % 2 === 0) {
      doc.setFillColor(255, 255, 255);
    } else {
      doc.setFillColor(248, 250, 252);
    }
    doc.rect(margin, y, tableWidth, 26, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + 26, margin + tableWidth, y + 26);

    doc.setTextColor(15, 23, 42);
    row.forEach((cell, cIdx) => {
      const text = String(cell ?? '');
      const clipped = text.length > 28 ? `${text.slice(0, 26)}...` : text;
      doc.text(clipped, margin + cIdx * colWidth + 10, y + 17);
    });
    y += 26;
  });

  doc.save(`${payload.fileName}.pdf`);
}
