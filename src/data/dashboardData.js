export const KPI_SUMMARY = [
  {
    id: 'total-employees',
    label: 'Total Employees',
    value: '1,248',
    delta: '+38 this quarter',
    positive: true,
    iconKey: 'users',
  },
  {
    id: 'avg-performance',
    label: 'Average Performance Score',
    value: '86.4%',
    delta: '+3.2% vs last quarter',
    positive: true,
    iconKey: 'award',
  },
  {
    id: 'skill-gaps',
    label: 'Employees with Skill Gaps',
    value: '184',
    delta: '14.7% of workforce',
    positive: false,
    iconKey: 'alert',
  },
  {
    id: 'training-recs',
    label: 'Training Recommendations',
    value: '32',
    delta: '91% role alignment',
    positive: true,
    iconKey: 'graduation',
  },
];

export const DEPARTMENT_PERFORMANCE = [
  {
    id: 'it',
    name: 'IT',
    fullName: 'Information Technology',
    totalEmployees: 342,
    avgPerformance: 89.4,
    skillGapStatus: 'Low Risk',
    gapEmployees: 28,
    trainingCompletion: 84,
    topGap: 'Cloud Native Security',
  },
  {
    id: 'hr',
    name: 'HR',
    fullName: 'Human Resources',
    totalEmployees: 118,
    avgPerformance: 87.2,
    skillGapStatus: 'On Track',
    gapEmployees: 14,
    trainingCompletion: 88,
    topGap: 'Predictive People Analytics',
  },
  {
    id: 'finance',
    name: 'Finance',
    fullName: 'Finance & Accounting',
    totalEmployees: 164,
    avgPerformance: 88.1,
    skillGapStatus: 'Low Risk',
    gapEmployees: 19,
    trainingCompletion: 82,
    topGap: 'Automated Risk Modeling',
  },
  {
    id: 'marketing',
    name: 'Marketing',
    fullName: 'Marketing & Growth',
    totalEmployees: 214,
    avgPerformance: 83.6,
    skillGapStatus: 'Moderate Gap',
    gapEmployees: 46,
    trainingCompletion: 69,
    topGap: 'AI Attribution & Analytics',
  },
  {
    id: 'sales',
    name: 'Sales',
    fullName: 'Enterprise & Mid-Market Sales',
    totalEmployees: 410,
    avgPerformance: 82.9,
    skillGapStatus: 'Action Needed',
    gapEmployees: 77,
    trainingCompletion: 64,
    topGap: 'Consultative Value Discovery',
  },
];

export const PERFORMANCE_TRENDS = {
  labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
  actual: [80.4, 81.2, 82.0, 83.1, 84.0, 84.9, 85.7, 86.4],
  target: [80.0, 80.5, 81.0, 81.5, 82.0, 82.5, 83.0, 83.5],
};

export const SKILL_GAP_DISTRIBUTION = {
  labels: ['Exceeds', 'On Target', 'Moderate Gap', 'Critical Gap'],
  counts: [386, 678, 132, 52],
};

export const TRAINING_PROGRESS_BY_DEPT = {
  labels: ['IT', 'HR', 'Finance', 'Marketing', 'Sales'],
  completed: [84, 88, 82, 69, 64],
  inProgress: [12, 9, 13, 21, 24],
  assigned: [4, 3, 5, 10, 12],
};

export const AI_INSIGHTS = [
  {
    id: 'common-gaps',
    category: 'Common Skill Gaps',
    severity: 'High Priority',
    summary: 'AI Workflow Fluency lags in 41% of Marketing and 34% of Sales roles.',
    metric: '112 employees',
  },
  {
    id: 'dept-training',
    category: 'Training Priority Units',
    severity: 'Action Needed',
    summary: 'Sales (64%) and Marketing (69%) trail org-wide L&D completion by 18%.',
    metric: 'Sales & Marketing',
  },
  {
    id: 'perf-trend',
    category: 'Performance Momentum',
    severity: 'Positive',
    summary: 'Org performance rose +6.0% since March (80.4% → 86.4%), led by IT.',
    metric: '+6.0% 8-mo lift',
  },
];

export const TRAINING_RECOMMENDATIONS = [
  {
    id: 'rec-1',
    target: 'Sales Team (48)',
    targetType: 'Department',
    skill: 'Value Discovery',
    topic: 'Enterprise Deal Strategy & AI Pipeline',
    duration: '4 Weeks',
    format: 'Cohort Workshop',
    estimatedLift: '+11.5% readiness',
    description:
      'Addresses discovery-stage conversion drop-offs across enterprise sales teams using live deal scoring.',
    modules: [
      'Executive ROI Framing & Discovery',
      'Predictive Pipeline Risk Qualification',
      'Multi-Stakeholder Expansion Playbooks',
    ],
  },
  {
    id: 'rec-2',
    target: 'Marketing Team (34)',
    targetType: 'Department',
    skill: 'AI Attribution',
    topic: 'Applied Attribution & SQL Reporting',
    duration: '3 Weeks',
    format: 'Self-Paced + Labs',
    estimatedLift: '+9.8% proficiency',
    description:
      'Bridges campaign execution and multi-touch revenue attribution modeling for growth roles.',
    modules: [
      'Multi-Touch Attribution Foundations',
      'Cohort Retention & Funnel Diagnostics',
      'Automated Campaign Dashboards',
    ],
  },
  {
    id: 'rec-3',
    target: 'Rohan Kulkarni (IT)',
    targetType: 'Employee',
    skill: 'Zero-Trust Security',
    topic: 'Cloud Native Security & Automation',
    duration: '2 Weeks',
    format: 'Technical Lab',
    estimatedLift: '+14.0% match',
    description:
      'Closes the security-architecture gap identified during the October engineering skill assessment.',
    modules: [
      'Service Mesh Identity & mTLS',
      'Automated Container Posture Scanning',
      'Incident Response Simulation Lab',
    ],
  },
  {
    id: 'rec-4',
    target: 'Ananya Deshmukh (HR)',
    targetType: 'Employee',
    skill: 'Workforce Modeling',
    topic: 'People Analytics & Attrition Lab',
    duration: '3 Weeks',
    format: 'Guided Case Study',
    estimatedLift: '+12.2% readiness',
    description:
      'Equips HR Business Partners to interpret skill-gap variance and quarterly readiness forecasts.',
    modules: [
      'Workforce Competency Matrix Design',
      'Early Attrition Signal Analysis',
      'L&D Budget ROI Modeling',
    ],
  },
];

export const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    action: 'New employee added',
    detail: 'Meera Iyer joined IT (EMP-1249).',
    time: '14m ago',
    type: 'employee',
  },
  {
    id: 'act-2',
    action: 'Performance data updated',
    detail: 'Q3 scores synced for 410 Sales employees.',
    time: '1h ago',
    type: 'performance',
  },
  {
    id: 'act-3',
    action: 'Skill gap analysis completed',
    detail: 'AI scan finished for Marketing & IT.',
    time: '3h ago',
    type: 'analysis',
  },
  {
    id: 'act-4',
    action: 'Training recommendation generated',
    detail: '4 Q4 upskilling tracks matched.',
    time: 'Yesterday',
    type: 'training',
  },
];

export const EMPLOYEES_DIRECTORY = [
  {
    id: 'EMP-1042',
    name: 'Priya Nair',
    role: 'HR Manager',
    department: 'HR',
    performance: 91.4,
    skillGap: 'None',
    status: 'Exceeds Target',
    training: 'People Analytics Lab (Completed)',
  },
  {
    id: 'EMP-1088',
    name: 'Rohan Kulkarni',
    role: 'Senior Cloud Engineer',
    department: 'IT',
    performance: 88.2,
    skillGap: 'Zero-Trust Security (-14%)',
    status: 'Moderate Gap',
    training: 'Cloud Native Security (In Progress)',
  },
  {
    id: 'EMP-1104',
    name: 'Ananya Deshmukh',
    role: 'HR Business Partner',
    department: 'HR',
    performance: 85.7,
    skillGap: 'Predictive Modeling (-11%)',
    status: 'Moderate Gap',
    training: 'Attrition Forecasting Lab (Assigned)',
  },
  {
    id: 'EMP-1156',
    name: 'Vikram Sharma',
    role: 'Enterprise Account Executive',
    department: 'Sales',
    performance: 79.4,
    skillGap: 'Value Discovery (-18%)',
    status: 'Action Needed',
    training: 'Enterprise Deal Strategy (Assigned)',
  },
  {
    id: 'EMP-1192',
    name: 'Neha Verma',
    role: 'Growth Marketing Lead',
    department: 'Marketing',
    performance: 82.8,
    skillGap: 'AI Attribution (-15%)',
    status: 'Moderate Gap',
    training: 'Applied Attribution & SQL (In Progress)',
  },
  {
    id: 'EMP-1215',
    name: 'Siddharth Rao',
    role: 'FP&A Senior Analyst',
    department: 'Finance',
    performance: 90.1,
    skillGap: 'None',
    status: 'Exceeds Target',
    training: 'Automated Risk Modeling (Completed)',
  },
  {
    id: 'EMP-1249',
    name: 'Meera Iyer',
    role: 'Cloud Security Analyst',
    department: 'IT',
    performance: 87.5,
    skillGap: 'Policy Automation (-6%)',
    status: 'On Track',
    training: 'Zero-Trust Architecture (In Progress)',
  },
];

export const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Skill gap scan completed',
    desc: 'Marketing & Sales Q4 role benchmark analysis is ready.',
    time: '18m ago',
  },
  {
    id: 'n2',
    title: '32 training plans matched',
    desc: 'AI recommended 4 priority cohorts based on Q3 scores.',
    time: '2h ago',
  },
  {
    id: 'n3',
    title: 'New employee synced',
    desc: 'Meera Iyer (IT) added to Employee Management.',
    time: 'Today',
  },
];

export const EMPLOYEE_NOTIFICATIONS = [
  {
    id: 'en1',
    title: 'New training matched',
    desc: 'Cloud Native Security & Policy Automation added to your plan.',
    time: '25m ago',
  },
  {
    id: 'en2',
    title: 'Q3 review score published',
    desc: 'Your performance score rose to 88.2% (+4.1%).',
    time: 'Yesterday',
  },
  {
    id: 'en3',
    title: 'Skill benchmark updated',
    desc: 'Senior Cloud Engineer Q4 competency targets updated.',
    time: '2d ago',
  },
];

export const EMPLOYEE_PORTAL_DATA = {
  kpis: [
    {
      id: 'emp-score',
      label: 'My Performance Score',
      value: '88.2%',
      delta: '+4.1% vs last review',
      positive: true,
      iconKey: 'award',
    },
    {
      id: 'emp-readiness',
      label: 'Role Skill Readiness',
      value: '84%',
      delta: '4 of 6 skills on target',
      positive: true,
      iconKey: 'target',
    },
    {
      id: 'emp-gaps',
      label: 'My Skill Gaps',
      value: '2',
      delta: '1 priority, 1 moderate',
      positive: false,
      iconKey: 'alert',
    },
    {
      id: 'emp-training',
      label: 'Assigned Trainings',
      value: '3',
      delta: '67% avg completion',
      positive: true,
      iconKey: 'graduation',
    },
  ],
  performanceTrend: {
    labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    myScore: [81.0, 82.4, 83.1, 84.5, 85.2, 86.4, 87.3, 88.2],
    roleBenchmark: [82.0, 82.5, 83.0, 83.5, 84.0, 84.5, 85.0, 85.5],
  },
  skillsBreakdown: [
    {
      skill: 'Cloud Architecture',
      current: 92,
      target: 88,
      status: 'Exceeds Target',
      action: 'Mentor Junior Engineers',
    },
    {
      skill: 'Zero-Trust Security',
      current: 74,
      target: 88,
      status: 'Priority Gap',
      action: 'Cloud Native Security Lab',
    },
    {
      skill: 'Kubernetes Automation',
      current: 86,
      target: 85,
      status: 'On Track',
      action: 'Maintain Proficiency',
    },
    {
      skill: 'Distributed Observability',
      current: 79,
      target: 86,
      status: 'Moderate Gap',
      action: 'OpenTelemetry & SLO Track',
    },
    {
      skill: 'Technical Documentation',
      current: 88,
      target: 85,
      status: 'Exceeds Target',
      action: 'Architecture RFC Lead',
    },
  ],
  aiCareerInsights: [
    {
      id: 'eci-1',
      category: 'Top Strength Signal',
      metric: '92% Proficiency',
      summary:
        'Your Cloud Architecture & Kubernetes Automation scores place you in the top 15% of IT engineers for Q3–Q4.',
    },
    {
      id: 'eci-2',
      category: 'Primary Promotion Readiness Gap',
      metric: '-14% vs Target',
      summary:
        'Closing your Zero-Trust Security gap (74% → 88%) is the single highest-leverage step toward Staff Engineer readiness.',
    },
    {
      id: 'eci-3',
      category: 'Recommended Weekly Focus',
      metric: '2.5 hrs / week',
      summary:
        'Completing 2 modules per week on your assigned Security & Observability tracks projects a +9.4% readiness lift by Q1.',
    },
  ],
  myTrainings: [
    {
      id: 'emp-rec-1',
      target: 'Assigned to You • Priority',
      targetType: 'Personal Track',
      skill: 'Zero-Trust Kubernetes Architecture',
      topic: 'Cloud Native Security & Policy Automation',
      duration: '2 Weeks • 4 Modules',
      format: 'Hands-On Technical Lab',
      estimatedLift: '+14.0% skill readiness',
      progress: 65,
      status: 'In Progress',
      description:
        'Tailored technical certification path closing the security-architecture gap identified in your October competency review.',
      modules: [
        'Service Mesh Identity & mTLS Policies',
        'Automated Container Posture Scanning',
        'Incident Response Simulation Lab',
      ],
    },
    {
      id: 'emp-rec-2',
      target: 'Recommended by AI • Q4',
      targetType: 'Personal Track',
      skill: 'Distributed Observability & SLOs',
      topic: 'OpenTelemetry Tracing & Reliability Engineering',
      duration: '2 Weeks • 3 Modules',
      format: 'Self-Paced Workshop',
      estimatedLift: '+7.5% role alignment',
      progress: 30,
      status: 'In Progress',
      description:
        'Strengthen end-to-end distributed tracing and error-budget alerting across microservices workloads.',
      modules: [
        'Instrumentation with OpenTelemetry',
        'Latency Percentile SLO Alerting',
        'Root-Cause Trace Diagnostics',
      ],
    },
    {
      id: 'emp-rec-3',
      target: 'Completed • Verified',
      targetType: 'Personal Track',
      skill: 'Kubernetes Workload Scaling',
      topic: 'Autoscaling & FinOps Cluster Optimization',
      duration: '1 Week • 3 Modules',
      format: 'Technical Assessment',
      estimatedLift: '+8.2% efficiency gain',
      progress: 100,
      status: 'Completed',
      description:
        'Completed cluster autoscaling and resource rightsizing certification with a 94% assessment score.',
      modules: [
        'Horizontal & Vertical Pod Autoscalers',
        'Spot Node Pool Governance',
        'Workload Cost Attribution',
      ],
    },
  ],
  recentActivities: [
    {
      id: 'ea-1',
      action: 'Module 2 completed',
      detail: 'Finished Automated Container Posture Scanning in Cloud Native Security.',
      time: '45 mins ago',
      type: 'training',
    },
    {
      id: 'ea-2',
      action: 'Q3 performance score published',
      detail: 'Your composite performance rating increased from 84.1% to 88.2%.',
      time: 'Yesterday',
      type: 'performance',
    },
    {
      id: 'ea-3',
      action: 'Skill gap assessment updated',
      detail: 'AI benchmarked your 5 core role skills against Q4 IT standards.',
      time: '2 days ago',
      type: 'analysis',
    },
    {
      id: 'ea-4',
      action: 'New training recommended',
      detail: 'OpenTelemetry Tracing & Reliability Engineering added to your learning plan.',
      time: '4 days ago',
      type: 'training',
    },
  ],
};
