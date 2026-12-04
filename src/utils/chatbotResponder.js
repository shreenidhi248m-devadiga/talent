import {
  KPI_SUMMARY,
  DEPARTMENT_PERFORMANCE,
  PERFORMANCE_TRENDS,
  SKILL_GAP_DISTRIBUTION,
  TRAINING_PROGRESS_BY_DEPT,
  AI_INSIGHTS,
  TRAINING_RECOMMENDATIONS,
  RECENT_ACTIVITIES,
  EMPLOYEES_DIRECTORY,
  NOTIFICATIONS,
  EMPLOYEE_NOTIFICATIONS,
  EMPLOYEE_PORTAL_DATA,
} from '../data/dashboardData.js';

export function normalizeQuery(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\w\s.%-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasWord(query, word) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`, 'i').test(query);
}

export function parseAnswerPreference(text) {
  const q = normalizeQuery(text);
  if (!q) return null;
  if (/^(simple|simple answer|short|short answer|brief|quick|summary|1)$/.test(q)) {
    return 'simple';
  }
  if (/^(detailed|detailed answer|detail|details|full|full answer|points|point wise|pointwise|elaborate|2)$/.test(q)) {
    return 'detailed';
  }
  return null;
}

export function isConversationalFiller(text) {
  const q = normalizeQuery(text);
  const greeting =
    /^(hi|hello|hey|good morning|good afternoon|good evening|hola|namaste)\b/.test(q) &&
    q.split(' ').length <= 4;
  const thanks =
    /\b(thanks|thank you|thx|appreciate it|got it)\b/.test(q) && q.split(' ').length <= 6;
  return greeting || thanks;
}

function scoreIntent(query, { phrases = [], words = [] }) {
  let score = 0;
  for (const phrase of phrases) {
    if (query.includes(phrase)) score += 4;
  }
  for (const word of words) {
    if (hasWord(query, word)) score += 2;
  }
  return score;
}

function pickTopIntents(query, intents, limit = 2) {
  const scored = intents
    .map((intent) => ({ intent, score: scoreIntent(query, intent) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return [];
  const topScore = scored[0].score;
  const picks = [scored[0].intent];

  if (
    limit > 1 &&
    scored.length > 1 &&
    scored[1].score >= 4 &&
    scored[1].score >= topScore - 2 &&
    scored[1].intent.id !== scored[0].intent.id &&
    (/\b(and|also|plus)\b/.test(query) || query.includes('?'))
  ) {
    picks.push(scored[1].intent);
  }
  return picks;
}

function isGreeting(q) {
  return /^(hi|hello|hey|good morning|good afternoon|good evening|hola|namaste)\b/.test(q) && q.split(' ').length <= 4;
}

function isThanks(q) {
  return /\b(thanks|thank you|thx|appreciate it|got it)\b/.test(q) && q.split(' ').length <= 6;
}

function findMentionedMonths(q, labels) {
  const monthAliases = {
    Mar: ['mar', 'march'],
    Apr: ['apr', 'april'],
    May: ['may'],
    Jun: ['jun', 'june'],
    Jul: ['jul', 'july'],
    Aug: ['aug', 'august'],
    Sep: ['sep', 'sept', 'september'],
    Oct: ['oct', 'october'],
  };
  const found = [];
  labels.forEach((label, idx) => {
    const keys = monthAliases[label] || [label.toLowerCase()];
    if (keys.some((k) => hasWord(q, k))) {
      found.push({ label, idx });
    }
  });
  return found;
}

/* -------------------------------------------------------------------------- */
/* 1. LANDING PAGE CHATBOT                                                    */
/* -------------------------------------------------------------------------- */

const LANDING_INTENTS = [
  {
    id: 'compare-roles',
    phrases: [
      'difference between',
      'hr admin vs employee',
      'hr admin and employee',
      'admin vs employee',
      'compare portals',
      'two portals',
      'both roles',
    ],
    words: ['difference', 'vs', 'compare'],
    simple: () =>
      'HR Admins manage org-wide workforce analytics, skill gaps, and reports; Employees track only their own performance, skill gaps, and assigned training.',
    detailed: () =>
      [
        'HR Admin vs. Employee Portals:',
        '• HR Admin Portal: Views all 1,248 employees, department performance rankings (IT, HR, Finance, Marketing, Sales), org-wide skill-gap distribution, employee directory management, training cohort assignments, and Excel (.xlsx) / PDF exports.',
        '• Employee Portal ("My Dashboard"): Focused strictly on the logged-in employee—personal performance trend vs. peer benchmark, individual skill-gap table, AI career insights, and assigned training modules.',
        '• Main Purpose: Keep organization-level HR decision-making separate from personal career development.',
      ].join('\n'),
  },
  {
    id: 'hr-admin-role',
    phrases: [
      'hr admin',
      'admin portal',
      'admin dashboard',
      'for hr',
      'hr manager',
      'admin do',
      'admin features',
      'admin user',
      'can hr',
    ],
    words: ['admin', 'manager', 'hr'],
    simple: (q) => {
      if (hasWord(q, 'export') || hasWord(q, 'report') || hasWord(q, 'pdf') || hasWord(q, 'excel')) {
        return 'Yes—HR Admins can export workforce and department reports in Excel (.xlsx) or PDF from the Reports tab.';
      }
      return 'HR Admins monitor org KPIs (1,248 employees), compare departments, spot skill gaps, assign trainings, and export reports.';
    },
    detailed: () =>
      [
        'HR Admin Role in TalentMetric:',
        '• Org Overview: Track 1,248 total employees, 86.4% average performance, and 184 employees with skill gaps.',
        '• Department Analytics: Compare IT, HR, Finance, Marketing, and Sales scores and training completion.',
        '• Employee & Training Management: Search or add employees and assign AI-matched training cohorts.',
        '• Reporting: Generate and download Excel (.xlsx) or PDF reports from the Reports tab.',
      ].join('\n'),
  },
  {
    id: 'employee-role',
    phrases: [
      'employee portal',
      'employee dashboard',
      'normal employee',
      'for employees',
      'employee do',
      'employee features',
      'employee user',
      'can employees',
    ],
    words: ['employee', 'employees', 'staff', 'learner'],
    simple: (q) => {
      if (hasWord(q, 'see') || hasWord(q, 'other') || hasWord(q, 'privacy') || hasWord(q, 'team')) {
        return 'No—employees only see their own performance, skill gaps, and assigned training.';
      }
      return 'Employees view their personal performance trend, role skill gaps, AI career insights, and assigned trainings.';
    },
    detailed: () =>
      [
        'Employee Portal ("My Dashboard"):',
        '• Personal Performance: Track individual review scores (e.g., 88.2%) against role benchmarks.',
        '• Skill Gap Breakdown: View current vs. target scores for each core competency.',
        '• AI Career Insights: Get personalized promotion-readiness signals and weekly study focus.',
        '• My Training: Follow assigned courses, track module completion, and inspect learning details.',
      ].join('\n'),
  },
  {
    id: 'users-general',
    phrases: [
      'who uses',
      'who is this for',
      'target users',
      'user roles',
      'account types',
      'software users',
      'types of users',
      'who can use',
    ],
    words: ['users', 'audience', 'who', 'roles', 'portals'],
    simple: () =>
      'TalentMetric is used by HR Admins / People Leaders and Employees across two role-based portals.',
    detailed: () =>
      [
        'Who Uses TalentMetric:',
        '• HR Admins & People Leaders: Use the HR Admin Dashboard to monitor workforce performance, identify department skill gaps, manage employees, assign training, and export reports.',
        '• Employees & Individual Contributors: Use the Employee Portal to track their personal performance trends, understand skill gaps against role standards, and complete recommended training.',
        '• Organizations: Built for companies replacing manual spreadsheets with data-driven workforce planning.',
      ].join('\n'),
  },
  {
    id: 'home-navigation',
    phrases: [
      'home button',
      'back to landing',
      'back to the landing',
      'get back to',
      'go back to',
      'return to landing',
      'return to the landing',
      'go back home',
    ],
    words: ['home', 'return'],
    simple: () =>
      'Click the Home button in the top bar (or sidebar) of any dashboard or the Login screen to return to the landing page.',
    detailed: () =>
      [
        'Returning to the Landing Page:',
        '• Dashboards (HR Admin & Employee): Click the "Home" button in the TopBar or the "Home" link/logo in the left Sidebar.',
        '• Login & Register Screen: Click the "Home" button in the top-right header or the TalentMetric logo.',
        '• Session State: Visiting the landing page preserves your login session so you can jump back via "Dashboard" in the navbar.',
      ].join('\n'),
  },
  {
    id: 'landing-sections',
    phrases: [
      'landing page',
      'on this page',
      'this page',
      'page sections',
      'what is on',
      'website layout',
    ],
    words: ['sections', 'page', 'layout', 'scroll'],
    simple: () =>
      'The landing page includes Hero Overview, Platform Capabilities, 4-Step Workflow, Analytics Preview, Benefits, and Contact/Legal links.',
    detailed: () =>
      [
        'Landing Page Sections & Purpose:',
        '• Hero (#home): Introduces TalentMetric’s purpose with a live executive overview card and Get Started CTA.',
        '• Platform Capabilities (#features): Highlights Performance Analytics, Skill Gap Analysis, Smart Training, and Role Portals.',
        '• How It Works (#how-it-works): Explains the 4-step data-to-training pipeline.',
        '• Analytics Preview (#dashboard-preview): Interactive department filter (All Teams, Engineering, Product, Revenue) with KPIs and skill bars.',
        '• Why TalentMetric (#about) & Footer: Summarizes business impact, Contact Sales walkthrough form, and Privacy/Terms.',
      ].join('\n'),
  },
  {
    id: 'features',
    phrases: ['platform capabilities', 'key features', 'what features', 'what does it offer'],
    words: ['features', 'capabilities', 'tools'],
    simple: () =>
      'Core features: Performance Analytics, Skill Gap Analysis, Smart Training Recommendations, and HR & Employee Portals.',
    detailed: () =>
      [
        'TalentMetric Core Features:',
        '• Performance Analytics: Monitor employee and department performance trends across review cycles.',
        '• Skill Gap Analysis: Benchmark current skills against role expectations to detect priority gaps early.',
        '• Smart Training Recommendations: Match employees and teams with targeted upskilling programs.',
        '• HR & Employee Portals: Separate workspaces with interactive charts, AI assistants, and PDF/Excel reporting.',
      ].join('\n'),
  },
  {
    id: 'how-it-works',
    phrases: ['how it works', 'how does it work', 'four steps', '4 steps'],
    words: ['steps', 'workflow', 'process'],
    simple: () =>
      '4 steps: 01 Connect Workforce Data → 02 Run AI Analysis → 03 Identify Skill Gaps → 04 Assign Training.',
    detailed: () =>
      [
        'How TalentMetric Works (4-Step Workflow):',
        '• 01 Connect Workforce Data: Import employee profiles, role benchmarks, and performance evaluations.',
        '• 02 Run AI Analysis: Evaluate trends across departments and competencies automatically.',
        '• 03 Identify Skill Gaps: Pinpoint missing skills and priority readiness gaps by role.',
        '• 04 Assign Training: Recommend targeted learning programs and track upskilling completion.',
      ].join('\n'),
  },
  {
    id: 'analytics-preview',
    phrases: ['analytics preview', 'department filter', 'live preview', 'preview section', 'try without'],
    words: ['preview', 'chart', 'charts', 'snapshot', 'filter'],
    simple: () =>
      'Scroll to Analytics Preview (#dashboard-preview) and switch between All Teams, Engineering, Product, and Revenue to inspect sample KPIs.',
    detailed: () =>
      [
        'Interactive Analytics Preview (#dashboard-preview):',
        '• Department Filters: Toggle between All Teams, Engineering, Product, and Revenue.',
        '• Live KPI Cards: Shows Employees, Avg. Performance, Skill Gaps, and Training Tracks per team.',
        '• Competency Bars: Compares current capability scores against required role targets.',
      ].join('\n'),
  },
  {
    id: 'benefits',
    phrases: ['why talentmetric', 'why use', 'what are the benefits', 'roi', 'outcomes'],
    words: ['benefits', 'advantage', 'value', 'impact', 'why'],
    simple: () =>
      'Benefits: 3.2x faster skill-gap discovery, 91% training-to-role alignment, and clear data-driven L&D decisions.',
    detailed: () =>
      [
        'Why Organizations Choose TalentMetric:',
        '• Better Workforce Decisions: Replaces fragmented spreadsheets with unified performance and skill intelligence.',
        '• Faster Gap Discovery: 3.2x faster identification of missing competencies across departments.',
        '• Higher Training Alignment: 91% role-to-training alignment so L&D budgets target measurable impact.',
        '• Employee Growth Visibility: Gives staff clear visibility into strengths, gaps, and career readiness.',
      ].join('\n'),
  },
  {
    id: 'registration-steps',
    phrases: [
      'how to register',
      'how do i register',
      'registration steps',
      'sign up steps',
      'create account',
      'what details',
    ],
    words: ['register', 'registration', 'signup'],
    simple: () =>
      'Click "Get Started", pick Employee or HR Admin, and complete the 3 steps (Personal, Role & Org, Security) or use the sample-fill bar.',
    detailed: () =>
      [
        '3-Step Registration Process:',
        '• Role Selection: Choose either Employee or HR Admin at the top of the card.',
        '• Step 1 — Personal: Enter Full Name, Phone Number, Work Email, and Location/City.',
        '• Step 2 — Role & Org: Enter Organization/Company, optional Employee ID, Job Title, and Department.',
        '• Step 3 — Security: Create and confirm a password (min. 6 characters), or click the sample-fill row to auto-populate.',
      ].join('\n'),
  },
  {
    id: 'auth-login',
    phrases: ['get started', 'how to start', 'how do i log in', 'how to login', 'sample login', 'test dashboard'],
    words: ['login', 'signin', 'account', 'sample', 'password', 'try'],
    simple: () =>
      'Click "Login" or "Get Started" in the navbar, choose HR Admin or Employee, and click the sample-fill bar to enter immediately.',
    detailed: () =>
      [
        'Getting Started / Signing In:',
        '• Open Auth Screen: Click "Login" or "Get Started" in the landing page navbar.',
        '• Pick Account Type: Toggle between HR Admin and Employee portals.',
        '• Quick Preview: Click the "Click to fill" sample row at the bottom of the form to auto-fill credentials (Priya Nair for HR Admin, Rohan Kulkarni for Employee) and sign in.',
      ].join('\n'),
  },
  {
    id: 'pricing',
    phrases: ['how much', 'pricing plan', 'is it free', 'cost of'],
    words: ['pricing', 'price', 'cost', 'free', 'paid', 'plan', 'plans', 'subscription'],
    simple: () =>
      'Pricing isn’t listed publicly—plans depend on workforce size. Click "Contact Sales" to request a quote.',
    detailed: () =>
      [
        'Pricing & Enterprise Plans:',
        '• Custom Quoting: TalentMetric tailors pricing to organization headcount and portal requirements rather than listing fixed public tiers.',
        '• How to Request: Click "Contact" in the navbar or "Contact Sales" at the bottom of the page and choose your workforce size.',
        '• Preview First: You can explore the interactive Analytics Preview and sample portals free right on this site.',
      ].join('\n'),
  },
  {
    id: 'contact-demo',
    phrases: ['contact sales', 'enterprise demo', 'request demo', 'book walkthrough', 'talk to someone'],
    words: ['contact', 'demo', 'walkthrough', 'sales', 'support', 'email'],
    simple: () =>
      'Click "Contact" in the navbar or "Contact Sales" in the CTA section to schedule an enterprise walkthrough.',
    detailed: () =>
      [
        'Contact & Enterprise Walkthrough:',
        '• Open Form: Click "Contact" in the header/footer or "Contact Sales" in the bottom CTA.',
        '• Details Requested: Full Name, Work Email, Role/Title, Workforce Size, and optional notes.',
        '• Response Time: The workforce advisory team responds within one business day.',
      ].join('\n'),
  },
  {
    id: 'reports-export',
    phrases: ['export report', 'download report', 'pdf or excel'],
    words: ['export', 'report', 'reports', 'pdf', 'excel', 'xlsx'],
    simple: () =>
      'Yes—HR Admins can export workforce and department reports as Excel (.xlsx) or PDF files in the Reports tab.',
    detailed: () =>
      [
        'Exporting Reports in TalentMetric:',
        '• Supported Formats: Excel (.xlsx) spreadsheets and formatted PDF documents.',
        '• Where to Access: Available inside the HR Admin Dashboard under the "Reports" sidebar tab.',
        '• Included Data: Organization KPIs, department performance summaries, and skill-gap breakdowns.',
      ].join('\n'),
  },
  {
    id: 'legal-privacy',
    phrases: ['privacy policy', 'terms and conditions', 'how is data', 'is my data safe'],
    words: ['privacy', 'terms', 'legal', 'security', 'policy', 'safe'],
    simple: () =>
      'Privacy Policy and Terms & Conditions are linked in the footer; role-based portals isolate employee and admin views.',
    detailed: () =>
      [
        'Privacy, Terms & Data Isolation:',
        '• Legal Docs: Click "Privacy Policy" or "Terms and Conditions" in the footer Legal & Governance column.',
        '• Role Separation: Employees only see personal metrics; organization-wide analytics are restricted to HR Admins.',
      ].join('\n'),
  },
  {
    id: 'theme-mobile',
    phrases: ['dark mode', 'light mode', 'mobile friendly', 'work on mobile', 'phone'],
    words: ['dark', 'light', 'theme', 'mobile', 'responsive'],
    simple: (q) =>
      hasWord(q, 'mobile') || hasWord(q, 'phone') || hasWord(q, 'responsive')
        ? 'Yes—the landing page, login screen, and both dashboards are responsive on desktop, tablet, and mobile.'
        : 'Yes—click the Sun/Moon icon in the top bar to switch between Light and Dark mode.',
    detailed: () =>
      [
        'Theme & Responsive Design:',
        '• Light / Dark Mode: Toggle via the Sun/Moon icon in the top bar; your choice persists across the landing page, login screen, and dashboards.',
        '• Responsive Layout: Adapts cleanly to mobile, tablet, and desktop screens with collapsible navigation menus.',
      ].join('\n'),
  },
  {
    id: 'ai-tech',
    phrases: ['how does ai', 'ai work', 'what ai', 'real ai', 'chatgpt', 'llm', 'chatbot'],
    words: ['ai', 'chatbot', 'bot', 'assistant', 'model', 'chatgpt', 'llm'],
    simple: () =>
      'TalentMetric uses role-aware AI assistants: this Guide helps landing-page visitors, while in-app assistants help HR Admins and Employees analyze their metrics.',
    detailed: () =>
      [
        'How AI Works in TalentMetric:',
        '• Landing Page Guide: Explains the project, main purpose, user roles, and website sections to visitors.',
        '• HR Admin Assistant: Answers questions on department scores, org skill gaps, employee risk flags, and training cohorts.',
        '• Employee Assistant: Helps individuals understand their performance trend, skill gaps, course modules, and career readiness.',
      ].join('\n'),
  },
  {
    id: 'software-overview',
    phrases: [
      'what is talentmetric',
      'about talentmetric',
      'about this website',
      'about this software',
      'what does this website do',
      'main purpose',
    ],
    words: ['talentmetric', 'software', 'website', 'platform', 'overview', 'about', 'project', 'purpose'],
    simple: () =>
      'TalentMetric is an AI workforce analytics website that tracks employee performance, identifies skill gaps, and recommends targeted training.',
    detailed: () =>
      [
        'TalentMetric — Project Overview & Main Purpose:',
        '• Main Purpose: Help organizations turn employee performance and skill records into smarter workforce & training decisions.',
        '• Key Problem Solved: Replaces scattered spreadsheets with clear performance trends, role-benchmarked skill gaps, and matched learning tracks.',
        '• Two Dedicated Portals: HR Admin Dashboard (org-wide analytics, directory, Excel/PDF reports) and Employee Portal (personal scores, gaps, trainings).',
        '• Website Structure: Landing page overview with interactive preview, 3-step registration/login, and role-aware AI assistants.',
      ].join('\n'),
  },
];

export function generateLandingReply(query, detailLevel = 'simple') {
  const q = normalizeQuery(query);
  if (!q) {
    return 'Please type a question about TalentMetric, its users, or this landing page.';
  }
  if (isGreeting(q)) {
    return 'Hello! Ask me any question about TalentMetric—what the project does, who uses it, or how to get started—and choose Simple or Detailed.';
  }
  if (isThanks(q)) {
    return 'You’re welcome! Ask anytime if you have more questions about TalentMetric.';
  }

  const picks = pickTopIntents(q, LANDING_INTENTS, 2);
  if (picks.length > 0) {
    const filtered =
      picks[0].id === 'compare-roles'
        ? [picks[0]]
        : picks.filter((p, idx) => idx === 0 || p.id !== 'compare-roles');

    return filtered
      .map((intent) => (detailLevel === 'detailed' ? intent.detailed(q) : intent.simple(q)))
      .join(detailLevel === 'detailed' ? '\n\n' : ' ');
  }

  if (detailLevel === 'detailed') {
    return [
      `I couldn’t find information on "${query.trim()}" because this assistant only covers the TalentMetric project and website:`,
      '• Project & Purpose: What TalentMetric does and who uses it (HR Admins & Employees).',
      '• Landing Page Sections: Features, 4-Step Workflow, Analytics Preview, and Benefits.',
      '• Getting Started: 3-step registration, sample login, Home navigation, and Contact Sales.',
    ].join('\n');
  }

  return `I don’t have info on "${query.trim()}"—I only answer questions about TalentMetric, its users, and this website.`;
}

/* -------------------------------------------------------------------------- */
/* 2. HR ADMIN CHATBOT                                                        */
/* -------------------------------------------------------------------------- */

function findAllDepartmentMentions(q) {
  const aliases = [
    { id: 'it', keys: ['it', 'information technology', 'engineering'] },
    { id: 'hr', keys: ['hr', 'human resources'] },
    { id: 'finance', keys: ['finance', 'accounting', 'fp&a'] },
    { id: 'marketing', keys: ['marketing', 'growth'] },
    { id: 'sales', keys: ['sales', 'revenue'] },
  ];
  const matched = [];
  for (const entry of aliases) {
    if (entry.keys.some((k) => (k.includes(' ') ? q.includes(k) : hasWord(q, k)))) {
      const dept = DEPARTMENT_PERFORMANCE.find((d) => d.id === entry.id);
      if (dept) matched.push(dept);
    }
  }
  return matched;
}

function formatDepartmentAnswer(dept, q, detailLevel) {
  const rec = TRAINING_RECOMMENDATIONS.find((r) =>
    r.target.toLowerCase().includes(dept.name.toLowerCase())
  );

  if (detailLevel === 'detailed') {
    const deptIdx = TRAINING_PROGRESS_BY_DEPT.labels.indexOf(dept.name);
    const inProg = deptIdx >= 0 ? TRAINING_PROGRESS_BY_DEPT.inProgress[deptIdx] : null;
    const assigned = deptIdx >= 0 ? TRAINING_PROGRESS_BY_DEPT.assigned[deptIdx] : null;
    const vsOrg = +(dept.avgPerformance - 86.4).toFixed(1);
    const lines = [
      `HR Admin Breakdown — ${dept.fullName} (${dept.name}):`,
      `• Headcount Share: ${dept.totalEmployees} employees (${((dept.totalEmployees / 1248) * 100).toFixed(1)}% of the 1,248 total workforce).`,
      `• Performance vs. Org: ${dept.avgPerformance}% (${vsOrg >= 0 ? `+${vsOrg}% above` : `${vsOrg}% below`} the 86.4% org average) — Status: ${dept.skillGapStatus}.`,
      `• Skill Gap Focus: ${dept.gapEmployees} employees flagged; primary gap is "${dept.topGap}".`,
      `• L&D Pipeline: ${dept.trainingCompletion}% Completed${inProg !== null ? `, ${inProg}% In Progress, ${assigned}% Assigned` : ''}.`,
    ];
    if (rec) {
      lines.push(
        `• Matched Cohort: "${rec.topic}" (${rec.duration}, ${rec.format}, ${rec.estimatedLift}).`
      );
    }
    lines.push('• HR Admin Actions: Filter this unit in Employee Management or export its metrics in Reports (Excel/PDF).');
    return lines.join('\n');
  }

  const asksHeadcount = /\b(how many|headcount|size|count|people|employees)\b/.test(q) && !/\bgap\b/.test(q);
  const asksScore = /\b(score|performance|avg|average|rating|risk)\b/.test(q);
  const asksGap = /\b(gap|gaps|weak|missing|top gap)\b/.test(q);
  const asksTraining = /\b(training|completion|course|cohort|workshop|learn)\b/.test(q);

  if (asksHeadcount && !asksScore && !asksGap && !asksTraining) {
    return `${dept.name} has ${dept.totalEmployees} employees (of 1,248 total).`;
  }
  if (asksGap && !asksScore && !asksHeadcount && !asksTraining) {
    return `${dept.name}: ${dept.gapEmployees} skill gaps (${dept.skillGapStatus}); top gap is ${dept.topGap}.`;
  }
  if (asksTraining && !asksScore && !asksHeadcount && !asksGap) {
    return `${dept.name} training completion is ${dept.trainingCompletion}%${rec ? ` — matched track: "${rec.topic}"` : ''}.`;
  }
  if (asksScore && !asksGap && !asksHeadcount && !asksTraining) {
    return `${dept.name} averages ${dept.avgPerformance}% performance (${dept.skillGapStatus}).`;
  }

  return `${dept.name}: ${dept.totalEmployees} employees, ${dept.avgPerformance}% score (${dept.skillGapStatus}), ${dept.gapEmployees} gaps, ${dept.trainingCompletion}% training completion.`;
}

function findEmployeeMention(q) {
  for (const emp of EMPLOYEES_DIRECTORY) {
    const first = emp.name.split(' ')[0].toLowerCase();
    const last = emp.name.split(' ')[1]?.toLowerCase() || '';
    if (
      q.includes(emp.name.toLowerCase()) ||
      q.includes(emp.id.toLowerCase()) ||
      hasWord(q, first) ||
      (last && hasWord(q, last))
    ) {
      return emp;
    }
  }
  return null;
}

function formatEmployeeAnswer(emp, q, detailLevel) {
  if (detailLevel === 'detailed') {
    const dept = DEPARTMENT_PERFORMANCE.find((d) => d.name === emp.department);
    const deptDiff = dept ? +(emp.performance - dept.avgPerformance).toFixed(1) : null;
    return [
      `HR Admin Employee Record — ${emp.name} (${emp.id}):`,
      `• Role & Unit: ${emp.role} in ${dept ? dept.fullName : emp.department}.`,
      `• Performance Benchmark: ${emp.performance}% (${emp.status})${deptDiff !== null ? ` — ${deptDiff >= 0 ? `+${deptDiff}% above` : `${deptDiff}% below`} ${emp.department} unit avg (${dept.avgPerformance}%)` : ''}.`,
      `• Identified Skill Gap: ${emp.skillGap}.`,
      `• Active Training Plan: ${emp.training}.`,
      '• HR Admin Context: Manage or review this record in the Employee Management tab and include it in PDF/Excel exports.',
    ].join('\n');
  }

  if (/\b(score|performance|rating)\b/.test(q) && !/\bgap|training\b/.test(q)) {
    return `${emp.name}: ${emp.performance}% performance (${emp.status}).`;
  }
  if (/\b(gap|skill|missing)\b/.test(q) && !/\btraining|score\b/.test(q)) {
    return `${emp.name}: skill gap is ${emp.skillGap} (${emp.status}).`;
  }
  if (/\b(training|course|module|learn)\b/.test(q) && !/\bgap|score\b/.test(q)) {
    return `${emp.name} training: ${emp.training}.`;
  }
  if (/\b(role|title|department|team|id|emp)\b/.test(q) && !/\bscore|gap|training\b/.test(q)) {
    return `${emp.name} (${emp.id}) is ${emp.role} in ${emp.department}.`;
  }
  return `${emp.name} (${emp.department}): ${emp.performance}% score, ${emp.skillGap}, ${emp.training}.`;
}

function findTrainingMention(q) {
  const map = [
    { idx: 0, keys: ['deal strategy', 'ai pipeline', 'value discovery'] },
    { idx: 1, keys: ['attribution', 'sql reporting', 'sql'] },
    { idx: 2, keys: ['cloud native', 'zero-trust', 'zero trust', 'security'] },
    { idx: 3, keys: ['people analytics', 'attrition', 'workforce modeling'] },
  ];
  for (const item of map) {
    if (item.keys.some((k) => q.includes(k))) {
      return TRAINING_RECOMMENDATIONS[item.idx];
    }
  }
  return null;
}

function formatTrainingAnswer(rec, q, detailLevel) {
  if (detailLevel === 'detailed') {
    return [
      `HR Admin Training Cohort — ${rec.topic}:`,
      `• Target Audience: ${rec.target} (${rec.targetType} — Skill: ${rec.skill}).`,
      `• Schedule & Format: ${rec.duration} • ${rec.format}.`,
      `• Projected Impact: ${rec.estimatedLift}.`,
      `• Summary: ${rec.description}`,
      `• Modules: ${rec.modules.join('; ')}.`,
    ].join('\n');
  }

  if (/\b(module|modules|syllabus|topics|cover)\b/.test(q)) {
    return `"${rec.topic}" modules: ${rec.modules.join(', ')}.`;
  }
  if (/\b(how long|duration|weeks|format)\b/.test(q)) {
    return `"${rec.topic}": ${rec.duration}, ${rec.format} for ${rec.target}.`;
  }
  return `"${rec.topic}" for ${rec.target} (${rec.duration}, ${rec.estimatedLift}).`;
}

const ADMIN_INTENTS = [
  {
    id: 'top-bottom-employee',
    phrases: ['highest score', 'top performer', 'best employee', 'lowest score', 'lowest performer'],
    words: ['top', 'highest', 'lowest', 'best', 'worst'],
    simple: (q) => {
      const sorted = [...EMPLOYEES_DIRECTORY].sort((a, b) => b.performance - a.performance);
      if (hasWord(q, 'lowest') || hasWord(q, 'worst')) {
        const low = sorted[sorted.length - 1];
        return `Lowest in directory: ${low.name} (${low.department}) at ${low.performance}% (${low.skillGap}).`;
      }
      const top = sorted[0];
      return `Top performer: ${top.name} (${top.department}) at ${top.performance}% (${top.status}).`;
    },
    detailed: () => {
      const sorted = [...EMPLOYEES_DIRECTORY].sort((a, b) => b.performance - a.performance);
      return [
        'HR Admin Employee Performance Ranking (Directory):',
        ...sorted.map(
          (e, i) => `• ${i + 1}. ${e.name} (${e.department}, ${e.role}): ${e.performance}% — ${e.status} (${e.skillGap})`
        ),
      ].join('\n');
    },
  },
  {
    id: 'headcount',
    phrases: ['total employees', 'how many employees', 'workforce size', 'headcount'],
    words: ['headcount', 'total', '1248', '1,248'],
    simple: () => 'Total workforce: 1,248 employees (+38 this quarter).',
    detailed: () =>
      [
        'HR Admin Workforce Headcount (1,248 Total, +38 this quarter):',
        ...DEPARTMENT_PERFORMANCE.map(
          (d) => `• ${d.fullName} (${d.name}): ${d.totalEmployees} employees (${d.avgPerformance}% avg score)`
        ),
      ].join('\n'),
  },
  {
    id: 'units-needing-training',
    phrases: [
      'which unit needs',
      'which department needs',
      'units need training',
      'departments need training',
      'priority training',
    ],
    words: ['unit', 'units', 'priority'],
    simple: () =>
      'Sales (82.9% score, 64% completion) and Marketing (83.6% score, 69% completion) need priority training.',
    detailed: () =>
      [
        'HR Admin Priority Units Needing Training:',
        '• 1. Sales (Action Needed): 410 employees, 82.9% score, 77 skill gaps, 64% training completion. Recommended: "Enterprise Deal Strategy & AI Pipeline" (4 Weeks, +11.5% readiness).',
        '• 2. Marketing (Moderate Gap): 214 employees, 83.6% score, 46 skill gaps, 69% training completion. Recommended: "Applied Attribution & SQL Reporting" (3 Weeks, +9.8% proficiency).',
        '• Org Benchmark Comparison: Both units trail HR (88%) and IT (84%) L&D completion by ~18%.',
      ].join('\n'),
  },
  {
    id: 'best-worst-dept',
    phrases: ['best department', 'top department', 'highest performing', 'lowest performing', 'department ranking'],
    words: ['compare', 'ranking', 'rank'],
    simple: () =>
      'IT leads at 89.4%, followed by Finance (88.1%), HR (87.2%), Marketing (83.6%), and Sales (82.9%).',
    detailed: () =>
      [
        'HR Admin Department Ranking:',
        '• 1. IT: 89.4% avg (342 staff, Low Risk, 84% training completion)',
        '• 2. Finance: 88.1% avg (164 staff, Low Risk, 82% training completion)',
        '• 3. HR: 87.2% avg (118 staff, On Track, 88% training completion)',
        '• 4. Marketing: 83.6% avg (214 staff, Moderate Gap, 69% training completion)',
        '• 5. Sales: 82.9% avg (410 staff, Action Needed, 64% training completion)',
      ].join('\n'),
  },
  {
    id: 'performance-trend',
    phrases: ['performance score', 'performance trend', 'summarize q4', 'q4 performance', 'monthly trend', 'average score'],
    words: ['trend', 'score', 'q4', 'q3', 'benchmark', '86.4'],
    simple: () =>
      'Org average performance is 86.4% (+3.2% vs. last quarter), rising from 80.4% in March vs. 83.5% target.',
    detailed: () =>
      [
        'HR Admin Organization Performance Summary:',
        '• Current Score: 86.4% (+3.2% vs. last quarter, +2.9% above the 83.5% target benchmark).',
        `• 8-Month Progression (Mar → Oct): ${PERFORMANCE_TRENDS.labels.map((m, i) => `${m} ${PERFORMANCE_TRENDS.actual[i]}%`).join(' → ')}.`,
        '• Top Drivers: IT (89.4%) and Finance (88.1%) lead overall momentum.',
      ].join('\n'),
  },
  {
    id: 'skill-gap-distribution',
    phrases: ['top org skill gaps', 'skill gap distribution', 'how many gaps', 'critical gap', 'moderate gap'],
    words: ['gaps', 'gap', 'critical', 'moderate', 'exceeds', 'distribution', '184'],
    simple: () =>
      '184 employees (14.7%) have skill gaps (132 Moderate, 52 Critical); top gap is AI Workflow Fluency (112 employees).',
    detailed: () => {
      const [exceeds, onTarget, moderate, critical] = SKILL_GAP_DISTRIBUTION.counts;
      return [
        'HR Admin Skill Gap Distribution (1,248 Employees):',
        `• Exceeds Target: ${exceeds} employees`,
        `• On Target: ${onTarget} employees`,
        `• Moderate Gap: ${moderate} employees`,
        `• Critical Gap: ${critical} employees`,
        '• Most Common Org Gap: AI Workflow Fluency lags in 41% of Marketing and 34% of Sales (112 employees).',
      ].join('\n');
    },
  },
  {
    id: 'high-risk-employees',
    phrases: ['high-risk employees', 'high risk employees', 'which employees', 'action needed', 'list employees'],
    words: ['risk', 'flagged', 'directory'],
    simple: () =>
      'Flagged employees: Vikram Sharma (Sales, -18%), Neha Verma (Marketing, -15%), Rohan Kulkarni (IT, -14%), and Ananya Deshmukh (HR, -11%).',
    detailed: () => {
      const flagged = EMPLOYEES_DIRECTORY.filter(
        (e) => e.status === 'Action Needed' || e.status === 'Moderate Gap'
      );
      return [
        'HR Admin Flagged Employees Needing Upskilling:',
        ...flagged.map(
          (e) => `• ${e.name} (${e.id}, ${e.department}): ${e.performance}% — ${e.skillGap} [${e.status}] • Training: ${e.training}`
        ),
      ].join('\n');
    },
  },
  {
    id: 'training-completion',
    phrases: ['training completion', 'completion rate', 'training progress'],
    words: ['completion', 'progress', 'completed'],
    simple: () =>
      'Training completion: HR 88%, IT 84%, Finance 82%, Marketing 69%, Sales 64%.',
    detailed: () =>
      [
        'HR Admin Training Progress by Department:',
        ...TRAINING_PROGRESS_BY_DEPT.labels.map(
          (label, i) =>
            `• ${label}: ${TRAINING_PROGRESS_BY_DEPT.completed[i]}% Completed, ${TRAINING_PROGRESS_BY_DEPT.inProgress[i]}% In Progress, ${TRAINING_PROGRESS_BY_DEPT.assigned[i]}% Assigned`
        ),
      ].join('\n'),
  },
  {
    id: 'training-recommendations',
    phrases: ['training recommendations', 'recommended training', 'which training', 'upskilling tracks'],
    words: ['training', 'courses', 'tracks', 'recommendations', 'workshop', 'cohort'],
    simple: () =>
      '32 active recommendations (91% role alignment) led by Enterprise Deal Strategy (Sales) and Applied Attribution (Marketing).',
    detailed: () =>
      [
        'HR Admin Training Recommendations (32 Active, 91% Role Alignment):',
        ...TRAINING_RECOMMENDATIONS.map(
          (r) => `• "${r.topic}" — ${r.target} (${r.duration}, ${r.format}, ${r.estimatedLift})`
        ),
      ].join('\n'),
  },
  {
    id: 'ai-insights',
    phrases: ['ai insights', 'insights panel', 'key insights'],
    words: ['insights', 'insight', 'signals'],
    simple: () =>
      'Top signals: AI Fluency gap (112 staff), Sales/Marketing trailing L&D by 18%, and +6.0% org performance lift since March.',
    detailed: () =>
      [
        'HR Admin AI Workforce Insights:',
        ...AI_INSIGHTS.map((i) => `• ${i.category} [${i.severity} — ${i.metric}]: ${i.summary}`),
      ].join('\n'),
  },
  {
    id: 'reports-export',
    phrases: ['export report', 'download report', 'pdf report', 'excel report'],
    words: ['report', 'reports', 'export', 'pdf', 'excel', 'xlsx', 'download'],
    simple: () =>
      'Open the "Reports" tab in the sidebar to export workforce data as Excel (.xlsx) or PDF.',
    detailed: () =>
      [
        'HR Admin Reporting & Exports:',
        '• Where to Go: Click "Reports" in the left HR Admin Sidebar.',
        '• Export Formats: Download formatted Excel (.xlsx) workbooks or PDF executive reports.',
        '• Contents: Includes KPI summary, department performance metrics, and skill-gap status.',
      ].join('\n'),
  },
  {
    id: 'add-employee',
    phrases: ['add employee', 'new employee', 'manage employees', 'employee management'],
    words: ['add', 'create', 'manage', 'onboarding'],
    simple: () =>
      'Use the "Employee Management" tab in the sidebar to search, filter, or add new employees.',
    detailed: () =>
      [
        'HR Admin Employee Management:',
        '• Directory View: Open "Employee Management" in the sidebar to inspect all listed staff, performance scores, and skill-gap statuses.',
        '• Search & Filter: Use the top search bar or status filters to locate specific roles or departments.',
        '• Add New Employee: Click "Add Employee" to onboard a new employee record into the workspace.',
      ].join('\n'),
  },
  {
    id: 'recent-activity',
    phrases: ['recent activity', 'recent activities', 'what happened', 'latest updates'],
    words: ['activity', 'activities', 'recent', 'latest', 'notifications', 'alerts'],
    simple: () =>
      `Latest: ${RECENT_ACTIVITIES[0].action} (${RECENT_ACTIVITIES[0].detail}, ${RECENT_ACTIVITIES[0].time}); ${NOTIFICATIONS.length} unread alerts.`,
    detailed: () =>
      [
        'HR Admin Recent Activities & Alerts:',
        ...RECENT_ACTIVITIES.map((a) => `• ${a.action} (${a.time}): ${a.detail}`),
        `• Notifications: ${NOTIFICATIONS.length} items available in the top-right bell menu.`,
      ].join('\n'),
  },
  {
    id: 'kpi-overview',
    phrases: ['kpi summary', 'dashboard overview', 'summarize dashboard', 'hr admin', 'admin info'],
    words: ['kpi', 'kpis', 'overview', 'summary', 'summarize', 'admin'],
    simple: () =>
      '1,248 employees | 86.4% avg performance (+3.2%) | 184 skill gaps (14.7%) | 32 training recommendations.',
    detailed: () =>
      [
        'HR Admin Portal — Current State & KPIs:',
        ...KPI_SUMMARY.map((k) => `• ${k.label}: ${k.value} (${k.delta})`),
        '• Portal Tools: Sidebar tabs for Employee Management, Performance Analytics, Skill Gap Analysis, AI Insights, Training, Reports (Excel/PDF), and Settings.',
      ].join('\n'),
  },
];

export function generateAdminReply(query, user, detailLevel = 'simple') {
  const q = normalizeQuery(query);
  const firstName = (user?.fullName || 'Priya').split(' ')[0];

  if (!q) {
    return 'Please type a question about your organization’s workforce data.';
  }
  if (isGreeting(q)) {
    return `Hello ${firstName}! Ask any HR Admin question (departments, employees, KPIs, skill gaps, training, or reports) and choose Simple or Detailed.`;
  }
  if (isThanks(q)) {
    return `Happy to help, ${firstName}! Let me know if you want to check another HR metric.`;
  }

  const emp = findEmployeeMention(q);
  if (emp) {
    return formatEmployeeAnswer(emp, q, detailLevel);
  }

  const training = findTrainingMention(q);
  if (training) {
    return formatTrainingAnswer(training, q, detailLevel);
  }

  const months = findMentionedMonths(q, PERFORMANCE_TRENDS.labels);
  if (months.length > 0 && !/\b(gap|headcount|training)\b/.test(q)) {
    if (detailLevel === 'detailed') {
      return [
        'HR Admin Monthly Performance Breakdown:',
        ...months.map(({ label, idx }) => {
          const actual = PERFORMANCE_TRENDS.actual[idx];
          const target = PERFORMANCE_TRENDS.target[idx];
          const diff = +(actual - target).toFixed(1);
          return `• ${label}: ${actual}% actual vs. ${target}% target (${diff >= 0 ? `+${diff}` : diff}% variance).`;
        }),
      ].join('\n');
    }
    return months
      .map(
        ({ label, idx }) =>
          `${label}: ${PERFORMANCE_TRENDS.actual[idx]}% (target ${PERFORMANCE_TRENDS.target[idx]}%)`
      )
      .join(' • ');
  }

  const depts = findAllDepartmentMentions(q);
  if (
    depts.length === 1 &&
    !/\b(compare|ranking|rank|best|worst|which unit|which department)\b/.test(q)
  ) {
    return formatDepartmentAnswer(depts[0], q, detailLevel);
  }
  if (depts.length > 1) {
    return depts
      .map((d) => formatDepartmentAnswer(d, q, detailLevel))
      .join(detailLevel === 'detailed' ? '\n\n' : ' | ');
  }

  const picks = pickTopIntents(q, ADMIN_INTENTS, 2);
  if (picks.length > 0) {
    return picks
      .map((intent) => (detailLevel === 'detailed' ? intent.detailed(q) : intent.simple(q)))
      .join(detailLevel === 'detailed' ? '\n\n' : ' ');
  }

  if (detailLevel === 'detailed') {
    return [
      `I couldn’t match "${query.trim()}" to an HR Admin metric. Here is what you can ask in this portal:`,
      '• Departments: IT, HR, Finance, Marketing, or Sales (scores, headcount, gaps, completion).',
      '• Employees: Priya Nair, Rohan Kulkarni, Ananya Deshmukh, Vikram Sharma, Neha Verma, Siddharth Rao, or Meera Iyer.',
      '• Org Trends & Tools: Monthly scores (Mar–Oct), skill-gap distribution, training cohorts, and Excel/PDF reports.',
    ].join('\n');
  }

  return `I couldn’t match "${query.trim()}" to an HR Admin metric. Try asking about a department, an employee name, org KPIs, or reports.`;
}

/* -------------------------------------------------------------------------- */
/* 3. EMPLOYEE CHATBOT                                                        */
/* -------------------------------------------------------------------------- */

function findEmployeeSkillMention(q) {
  const aliases = [
    { idx: 0, keys: ['cloud architecture', 'architecture'] },
    { idx: 1, keys: ['zero-trust', 'zero trust', 'security'] },
    { idx: 2, keys: ['kubernetes', 'k8s', 'automation'] },
    { idx: 3, keys: ['observability', 'distributed'] },
    { idx: 4, keys: ['documentation', 'technical doc', 'rfc'] },
  ];
  const matched = [];
  for (const item of aliases) {
    if (item.keys.some((k) => q.includes(k))) {
      matched.push(EMPLOYEE_PORTAL_DATA.skillsBreakdown[item.idx]);
    }
  }
  return matched;
}

function formatEmployeeSkillAnswer(skill, q, detailLevel) {
  const diff = skill.current - skill.target;
  const diffLabel = diff >= 0 ? `+${diff}% above target` : `${diff}% below target`;

  if (detailLevel === 'detailed') {
    const matchedCourse = EMPLOYEE_PORTAL_DATA.myTrainings.find((t) =>
      skill.skill.toLowerCase().includes('security')
        ? t.id === 'emp-rec-1'
        : skill.skill.toLowerCase().includes('observability')
        ? t.id === 'emp-rec-2'
        : skill.skill.toLowerCase().includes('kubernetes')
        ? t.id === 'emp-rec-3'
        : false
    );
    const lines = [
      `Employee Portal Skill Analysis — ${skill.skill}:`,
      `• Score vs. Role Benchmark: ${skill.current}% current vs. ${skill.target}% Senior Cloud Engineer target (${diffLabel}).`,
      `• Assessment Status: ${skill.status} (contributes to your 84% overall Role Skill Readiness).`,
      `• Recommended Next Step: ${skill.action}.`,
    ];
    if (matchedCourse) {
      lines.push(
        `• Matched Course: "${matchedCourse.topic}" (${matchedCourse.status}, ${matchedCourse.progress}% complete, ${matchedCourse.duration}, ${matchedCourse.estimatedLift}).`
      );
    }
    return lines.join('\n');
  }

  if (/\b(target|benchmark|required|goal)\b/.test(q) && !/\baction|next|why\b/.test(q)) {
    return `${skill.skill}: ${skill.current}% vs. ${skill.target}% target (${diffLabel}).`;
  }
  if (/\b(action|next|how to improve|recommend|fix|close)\b/.test(q)) {
    return `${skill.skill} (${skill.status}): next action is ${skill.action}.`;
  }
  return `${skill.skill}: ${skill.current}% vs. ${skill.target}% target (${skill.status}) — ${skill.action}.`;
}

function findEmployeeCourseMention(q) {
  const aliases = [
    { idx: 0, keys: ['cloud native', 'policy automation', 'security lab'] },
    { idx: 1, keys: ['opentelemetry', 'tracing', 'reliability engineering', 'slo track'] },
    { idx: 2, keys: ['autoscaling', 'finops', 'cluster optimization'] },
  ];
  for (const item of aliases) {
    if (item.keys.some((k) => q.includes(k))) {
      return EMPLOYEE_PORTAL_DATA.myTrainings[item.idx];
    }
  }
  return null;
}

function formatEmployeeCourseAnswer(course, q, detailLevel) {
  if (detailLevel === 'detailed') {
    return [
      `Assigned Course — ${course.topic}:`,
      `• Target Skill: ${course.skill} (${course.target}).`,
      `• Progress & Status: ${course.status} — ${course.progress}% complete.`,
      `• Format & Duration: ${course.duration} • ${course.format} (${course.estimatedLift}).`,
      `• Modules: ${course.modules.join('; ')}.`,
      `• Overview: ${course.description}`,
    ].join('\n');
  }

  if (/\b(module|modules|syllabus|cover|topics)\b/.test(q)) {
    return `"${course.topic}" modules: ${course.modules.join(', ')}.`;
  }
  if (/\b(progress|complete|completed|finished|percent|far)\b/.test(q)) {
    return `"${course.topic}": ${course.status} (${course.progress}% complete).`;
  }
  return `"${course.topic}" (${course.progress}% complete, ${course.duration}) — ${course.estimatedLift}.`;
}

const EMPLOYEE_INTENTS = [
  {
    id: 'privacy-other-data',
    phrases: ['other employees', 'see others', 'colleague score', 'team data', 'admin data'],
    words: ['colleague', 'colleagues', 'peers', 'others'],
    simple: () =>
      'No—the Employee Portal only shows your personal scores, skill gaps, and assigned courses.',
    detailed: () =>
      [
        'Employee Portal Data Scope & Privacy:',
        '• Visible to You: Your personal KPIs, performance trend vs. anonymized role benchmark, skill-gap table, and assigned trainings.',
        '• Restricted: Individual colleague records and organization-wide department reports are only accessible inside the HR Admin Portal.',
      ].join('\n'),
  },
  {
    id: 'my-profile',
    phrases: ['my profile', 'my role', 'who am i', 'my department', 'employee id'],
    words: ['profile', 'role', 'department', 'id', 'title', 'email'],
    simple: (_q, user) =>
      `${user?.fullName || 'Rohan Kulkarni'} (${user?.employeeId || 'EMP-1088'}), ${user?.jobTitle || 'Senior Cloud Engineer'} in ${user?.department || 'IT'}.`,
    detailed: (_q, user) =>
      [
        'Your Employee Profile:',
        `• Name & ID: ${user?.fullName || 'Rohan Kulkarni'} (${user?.employeeId || 'EMP-1088'})`,
        `• Role & Department: ${user?.jobTitle || 'Senior Cloud Engineer'} • ${user?.department || 'IT'}`,
        `• Work Email: ${user?.email || 'rohan.k@northstar.io'}`,
        '• Portal Snapshot: 88.2% performance score, 84% role readiness, 2 skill gaps, 3 assigned trainings.',
      ].join('\n'),
  },
  {
    id: 'my-score',
    phrases: ['explain my 88.2', 'my score', 'my performance', 'performance trend', 'peer benchmark', 'how am i doing'],
    words: ['score', '88.2', 'performance', 'trend', 'rating', 'benchmark'],
    simple: () =>
      'Your performance score is 88.2% (+4.1% vs. last review), beating the 85.5% peer benchmark.',
    detailed: () => {
      const t = EMPLOYEE_PORTAL_DATA.performanceTrend;
      return [
        'Your Performance Score Breakdown (88.2%):',
        '• Comparison: +4.1% vs. your last review and +2.7% ahead of the 85.5% role benchmark.',
        `• Mar → Oct Trend: ${t.labels.map((m, i) => `${m} ${t.myScore[i]}%`).join(' → ')}.`,
        '• Top Drivers: Cloud Architecture (92%) and Technical Documentation (88%) exceed role targets.',
      ].join('\n');
    },
  },
  {
    id: 'my-readiness',
    phrases: ['role readiness', 'skill readiness', 'ready for', 'next level', 'staff engineer'],
    words: ['readiness', 'promotion', 'promote', 'staff', 'level', 'career'],
    simple: () =>
      'Role readiness is 84%. Close Zero-Trust Security (74% → 88%+) and Observability (79% → 86%) for Staff Engineer readiness.',
    detailed: () =>
      [
        'Next-Level / Staff Engineer Readiness (84% Current):',
        '• On/Above Target: Cloud Architecture (92%), Technical Documentation (88%), Kubernetes Automation (86%).',
        '• Remaining Gaps: Zero-Trust Security (74% → 88%+) and Distributed Observability (79% → 86%).',
        '• Weekly Plan: 2.5 hrs/week (~2 modules/week) projects +9.4% readiness lift by Q1.',
      ].join('\n'),
  },
  {
    id: 'my-strengths',
    phrases: ['my strengths', 'strongest skills', 'best skill', 'top skill', 'exceeds target'],
    words: ['strength', 'strengths', 'strongest', 'best', 'exceeds', 'top'],
    simple: () =>
      'Top strengths: Cloud Architecture (92%), Technical Documentation (88%), and Kubernetes Automation (86%).',
    detailed: () => {
      const strong = EMPLOYEE_PORTAL_DATA.skillsBreakdown.filter(
        (s) => s.status === 'Exceeds Target' || s.status === 'On Track'
      );
      return [
        'Your Strongest Core Competencies:',
        ...strong.map(
          (s) => `• ${s.skill}: ${s.current}% vs. ${s.target}% target (${s.status}) — Action: ${s.action}`
        ),
      ].join('\n');
    },
  },
  {
    id: 'my-gaps',
    phrases: ['my skill gaps', 'why is security a gap', 'which gaps', 'areas to improve', 'weak skills'],
    words: ['gap', 'gaps', 'weak', 'missing', 'improve', 'priority'],
    simple: () =>
      '2 skill gaps: Zero-Trust Security (-14% Priority Gap) and Distributed Observability (-7% Moderate Gap).',
    detailed: () =>
      [
        'Your Skill Gap Breakdown:',
        '• 1. Zero-Trust Security (Priority Gap): 74% current vs. 88% target (-14%). Action: Cloud Native Security Lab (65% complete).',
        '• 2. Distributed Observability (Moderate Gap): 79% current vs. 86% target (-7%). Action: OpenTelemetry & SLO Track (30% complete).',
        '• Impact: Closing Security first adds an estimated +14.0% skill readiness.',
      ].join('\n'),
  },
  {
    id: 'training-order',
    phrases: ['which training comes first', 'what should i study', 'next training', 'weekly focus', 'how many hours'],
    words: ['first', 'prioritize', 'study', 'hours', 'schedule'],
    simple: () =>
      'Start with "Cloud Native Security & Policy Automation" (65% done, ~2.5 hrs/week) to close your -14% Security gap.',
    detailed: () => {
      const first = EMPLOYEE_PORTAL_DATA.myTrainings[0];
      const second = EMPLOYEE_PORTAL_DATA.myTrainings[1];
      return [
        'Recommended Training Priority:',
        `• Priority 1: "${first.topic}" (${first.progress}% complete, ${first.duration}) — closes your -14% Zero-Trust Security gap (${first.estimatedLift}).`,
        `• Priority 2: "${second.topic}" (${second.progress}% complete, ${second.duration}) — closes Distributed Observability (${second.estimatedLift}).`,
        '• Weekly Pace: 2.5 hrs/week (~2 modules/week) keeps you on track for Q1 readiness.',
      ].join('\n');
    },
  },
  {
    id: 'all-trainings',
    phrases: ['my trainings', 'assigned trainings', 'all courses', 'completed training', 'training list'],
    words: ['training', 'trainings', 'course', 'courses', 'modules', 'completed'],
    simple: () =>
      '3 assigned trainings (67% avg): Cloud Native Security (65%), OpenTelemetry Tracing (30%), Autoscaling & FinOps (100% Completed).',
    detailed: () =>
      [
        'Your Assigned Learning Tracks (67% Avg Completion):',
        ...EMPLOYEE_PORTAL_DATA.myTrainings.map(
          (t) => `• "${t.topic}" — ${t.status} (${t.progress}%, ${t.duration}, ${t.estimatedLift})`
        ),
      ].join('\n'),
  },
  {
    id: 'recent-activities',
    phrases: ['recent activity', 'recent activities', 'my notifications', 'latest updates'],
    words: ['activity', 'activities', 'recent', 'notifications', 'updates', 'latest'],
    simple: () =>
      `Latest: ${EMPLOYEE_PORTAL_DATA.recentActivities[0].action} (${EMPLOYEE_PORTAL_DATA.recentActivities[0].time}); ${EMPLOYEE_NOTIFICATIONS.length} notifications.`,
    detailed: () =>
      [
        'Your Recent Activities & Notifications:',
        ...EMPLOYEE_PORTAL_DATA.recentActivities.map(
          (a) => `• ${a.action} (${a.time}): ${a.detail}`
        ),
        `• Unread Alerts: ${EMPLOYEE_NOTIFICATIONS.length} items in the top-right bell icon.`,
      ].join('\n'),
  },
  {
    id: 'ai-insights',
    phrases: ['career insights', 'ai insights', 'ai recommendations'],
    words: ['insight', 'insights', 'advice', 'recommend'],
    simple: () =>
      'Top signals: 92% Cloud Architecture strength, -14% Zero-Trust Security promotion gap, and 2.5 hrs/week recommended study pace.',
    detailed: () =>
      [
        'Your AI Career Insights:',
        ...EMPLOYEE_PORTAL_DATA.aiCareerInsights.map(
          (c) => `• ${c.category} (${c.metric}): ${c.summary}`
        ),
      ].join('\n'),
  },
];

export function generateEmployeeReply(query, user, detailLevel = 'simple') {
  const q = normalizeQuery(query);
  const firstName = (user?.fullName || 'Rohan').split(' ')[0];

  if (!q) {
    return 'Please type a question about your performance, skills, or trainings.';
  }
  if (isGreeting(q)) {
    return `Hello ${firstName}! Ask any question about your score, skills, courses, or readiness and pick Simple or Detailed.`;
  }
  if (isThanks(q)) {
    return `Glad that helped, ${firstName}! Ask anytime if you want to inspect another skill or course.`;
  }

  const course = findEmployeeCourseMention(q);
  if (course) {
    return formatEmployeeCourseAnswer(course, q, detailLevel);
  }

  const skills = findEmployeeSkillMention(q);
  if (skills.length > 0) {
    return skills
      .map((s) => formatEmployeeSkillAnswer(s, q, detailLevel))
      .join(detailLevel === 'detailed' ? '\n\n' : ' | ');
  }

  const months = findMentionedMonths(q, EMPLOYEE_PORTAL_DATA.performanceTrend.labels);
  if (months.length > 0) {
    if (detailLevel === 'detailed') {
      return [
        'Your Personal Performance by Month:',
        ...months.map(({ label, idx }) => {
          const score = EMPLOYEE_PORTAL_DATA.performanceTrend.myScore[idx];
          const bench = EMPLOYEE_PORTAL_DATA.performanceTrend.roleBenchmark[idx];
          const diff = +(score - bench).toFixed(1);
          return `• ${label}: ${score}% score vs. ${bench}% role benchmark (${diff >= 0 ? `+${diff}` : diff}%).`;
        }),
      ].join('\n');
    }
    return months
      .map(({ label, idx }) => {
        const score = EMPLOYEE_PORTAL_DATA.performanceTrend.myScore[idx];
        const bench = EMPLOYEE_PORTAL_DATA.performanceTrend.roleBenchmark[idx];
        return `${label}: ${score}% (benchmark ${bench}%)`;
      })
      .join(' • ');
  }

  const picks = pickTopIntents(q, EMPLOYEE_INTENTS, 2);
  if (picks.length > 0) {
    return picks
      .map((intent) => (detailLevel === 'detailed' ? intent.detailed(q, user) : intent.simple(q, user)))
      .join(detailLevel === 'detailed' ? '\n\n' : ' ');
  }

  if (detailLevel === 'detailed') {
    return [
      `I couldn’t match "${query.trim()}" to an item in your Employee Portal. Here is what I can answer:`,
      '• Skills: Cloud Architecture, Zero-Trust Security, Kubernetes Automation, Distributed Observability, Technical Documentation.',
      '• Performance: Your 88.2% score, role benchmark comparison, or any month from Mar–Oct.',
      '• Learning & Career: Assigned courses, module details, Staff Engineer readiness, and recent activity.',
    ].join('\n');
  }

  return `I couldn’t match "${query.trim()}" in your portal, ${firstName}. Try asking about your 88.2% score, a specific skill, or your assigned courses.`;
}
