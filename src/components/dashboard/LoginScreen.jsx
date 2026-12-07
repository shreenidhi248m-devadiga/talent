import React, { useState, useEffect } from 'react';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  User,
  Phone,
  MapPin,
  Building2,
  Hash,
  Briefcase,
  Layers,
  ChevronDown,
  Check,
  ShieldCheck,
  UserCheck,
  Home,
  Sparkles,
  BarChart3,
  Target,
  GraduationCap,
} from 'lucide-react';
import { Logo } from '../Logo';

const JOB_TITLE_OPTIONS_BY_ROLE = {
  admin: [
    'CHRO / Chief People Officer',
    'VP of Human Resources',
    'HR Director',
    'HR Manager',
    'People Analytics Lead',
    'HR Business Partner',
  ],
  employee: [
    'Senior Cloud Engineer',
    'Software Engineer',
    'Product Manager',
    'Data Analyst',
    'Growth Marketing Lead',
    'Enterprise Account Executive',
    'FP&A Senior Analyst',
    'Specialist / Individual Contributor',
  ],
};

const DEPARTMENT_OPTIONS = [
  'IT',
  'HR',
  'Finance',
  'Marketing',
  'Sales',
  'Operations',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  company: '',
  employeeId: '',
  jobTitle: '',
  department: '',
  password: '',
  confirmPassword: '',
};

const SAMPLES_BY_ROLE = {
  admin: {
    fullName: 'Priya Nair',
    phone: '+91 98450 12345',
    email: 'priya.nair@northstar.io',
    location: 'Bengaluru, India',
    company: 'Northstar Systems',
    employeeId: 'EMP-1042',
    jobTitle: 'HR Manager',
    department: 'HR',
    password: 'TalentMetric@2026',
    confirmPassword: 'TalentMetric@2026',
  },
  employee: {
    fullName: 'Rohan Kulkarni',
    phone: '+91 98201 44510',
    email: 'rohan.k@northstar.io',
    location: 'Pune, India',
    company: 'Northstar Systems',
    employeeId: 'EMP-1088',
    jobTitle: 'Senior Cloud Engineer',
    department: 'IT',
    password: 'TalentMetric@2026',
    confirmPassword: 'TalentMetric@2026',
  },
};

const REGISTRATION_STEPS = [
  { id: 1, label: 'Personal' },
  { id: 2, label: 'Role & Org' },
  { id: 3, label: 'Security' },
];

export function LoginScreen({
  darkMode,
  onToggleDarkMode,
  onLogin,
  onGoHome,
  initialMode = 'login',
}) {
  const [authMode, setAuthMode] = useState(initialMode); // 'login' | 'register'
  const [accountRole, setAccountRole] = useState('admin'); // 'employee' | 'admin'
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [sampleApplied, setSampleApplied] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setStep(1);
    setShowPassword(false);
    setPasswordError('');
    setSampleApplied(false);
    setForm(INITIAL_FORM);
  }, [authMode, accountRole]);

  const isLogin = authMode === 'login';
  const currentSample = SAMPLES_BY_ROLE[accountRole];

  const handleApplySample = () => {
    setForm(currentSample);
    setPasswordError('');
    setSampleApplied(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && step < 3) {
      setStep((prev) => prev + 1);
      return;
    }
    if (!isLogin && form.password !== form.confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    onLogin({
      role: accountRole,
      fullName:
        form.fullName ||
        (accountRole === 'admin' ? 'Priya Nair' : 'Rohan Kulkarni'),
      email: form.email || currentSample.email,
      jobTitle:
        form.jobTitle ||
        (accountRole === 'admin' ? 'HR Admin' : 'Senior Cloud Engineer'),
      department:
        form.department || (accountRole === 'admin' ? 'HR' : 'IT'),
      employeeId:
        form.employeeId ||
        (accountRole === 'admin' ? 'EMP-1042' : 'EMP-1088'),
    });
  };

  const inputClass =
    'w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50/90 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-700/90 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488] transition-all';

  const selectClass = `${inputClass} pr-9 appearance-none cursor-pointer`;

  const isAdmin = accountRole === 'admin';

  const roleHighlights = isAdmin
    ? [
        {
          icon: BarChart3,
          title: 'Workforce KPIs & Skill Heatmaps',
          desc: 'Monitor department performance and uncover organization-wide skill gaps.',
          color: 'text-[#2DD4BF] bg-[#0D9488]/20 border-[#2DD4BF]/30',
        },
        {
          icon: Target,
          title: 'Training Need Intelligence',
          desc: 'Identify employees needing targeted training by exact subject and gap %.',
          color: 'text-sky-300 bg-sky-500/20 border-sky-400/30',
        },
        {
          icon: ShieldCheck,
          title: 'Enterprise Role Governance',
          desc: 'Manage teams, assign learning tracks, and export executive audit reports.',
          color: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30',
        },
      ]
    : [
        {
          icon: Target,
          title: 'Personal Skill Gap Breakdown',
          desc: 'Benchmark your core competencies directly against your role target.',
          color: 'text-[#2DD4BF] bg-[#0D9488]/20 border-[#2DD4BF]/30',
        },
        {
          icon: GraduationCap,
          title: 'Custom Upskilling Roadmap',
          desc: 'Focus on high-impact modules and track weekly readiness improvements.',
          color: 'text-sky-300 bg-sky-500/20 border-sky-400/30',
        },
        {
          icon: Sparkles,
          title: 'AI Career Growth Insights',
          desc: 'Receive tailored promotion signals and instant AI learning guidance.',
          color: 'text-emerald-300 bg-emerald-500/20 border-emerald-400/30',
        },
      ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F0FDFA] via-[#F8FAFC] to-[#EFF6FF] dark:from-[#040A17] dark:via-[#060E1F] dark:to-[#071B2E] bg-enterprise-grid flex flex-col justify-between p-4 sm:p-6">
      {/* Ambient Brand Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-[#14B8A6]/15 dark:bg-[#0D9488]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#0EA5E9]/15 dark:bg-[#0EA5E9]/10 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between max-w-5xl w-full mx-auto">
        {onGoHome ? (
          <button
            type="button"
            onClick={onGoHome}
            className="text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
            aria-label="Go to TalentMetric landing page"
            title="Go to landing page"
          >
            <Logo size="lg" />
          </button>
        ) : (
          <Logo size="lg" />
        )}
        <div className="flex items-center gap-2">
          {onGoHome && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CCFBF1] dark:border-slate-700 bg-white/90 dark:bg-[#0B1528]/90 backdrop-blur-sm text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:bg-[#F0FDFA] dark:hover:bg-[#0D9488]/20 hover:border-[#0D9488]/50 shadow-2xs transition-all cursor-pointer"
              aria-label="Go to landing page"
              title="Go to landing page"
            >
              <Home className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>Home</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white/90 dark:bg-[#0B1528]/90 backdrop-blur-sm text-slate-600 dark:text-slate-300 hover:text-[#0D9488] dark:hover:text-[#2DD4BF] hover:border-[#0D9488]/40 shadow-2xs transition-all cursor-pointer"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div
        className={`relative z-10 w-full ${
          isLogin ? 'max-w-4xl' : 'max-w-5xl'
        } mx-auto my-6 sm:my-8 rounded-3xl bg-white/95 dark:bg-[#0B1528]/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 shadow-[0_24px_60px_-15px_rgba(11,27,59,0.18)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden grid grid-cols-1 lg:grid-cols-12`}
      >
        {/* Left Colorful Brand Panel */}
        <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#0B1B3B] via-[#0F3452] to-[#0D9488] text-white p-7 sm:p-8 flex flex-col justify-between">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#2DD4BF]/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 w-60 h-60 rounded-full bg-[#38BDF8]/20 blur-2xl"
          />

          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#CCFBF1]">
                {isAdmin ? 'HR Admin Workspace' : 'Employee Growth Portal'}
              </span>
            </div>

            <div className="space-y-2.5">
              <h2 className="text-2xl sm:text-[26px] font-bold tracking-tight leading-tight text-white">
                {isAdmin
                  ? 'Lead workforce readiness with precision.'
                  : 'Accelerate your skills and career growth.'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                {isAdmin
                  ? 'Track live department metrics, pinpoint critical skill gaps, and assign AI-guided training.'
                  : 'View real-time competency benchmarks, close skill gaps, and level up faster.'}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {roleHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs"
                  >
                    <div
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${item.color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">{item.title}</p>
                      <p className="text-[11px] text-slate-200/80 leading-snug mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-white/15 flex items-center justify-between text-[11px] text-[#CCFBF1]/90">
            <span>Enterprise Skill Intelligence</span>
            <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 font-semibold text-white">
              Role-Based Access
            </span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 relative flex flex-col justify-center">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1B3B] via-[#0D9488] to-[#2DD4BF]" />
          <div className="p-6 sm:p-8 lg:p-9 space-y-5">
            {/* Title */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
                  {isLogin
                    ? 'Sign in to TalentMetric'
                    : step === 1
                    ? 'Register for TalentMetric'
                    : step === 2
                    ? 'Role & Organization'
                    : 'Account Security'}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {isLogin
                    ? 'Choose your account type and sign in to your workspace.'
                    : `Step ${step} of 3 — Create your ${
                        isAdmin ? 'HR Admin' : 'Employee'
                      } account.`}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                  isAdmin
                    ? 'bg-[#0B1B3B]/5 text-[#0B1B3B] border-[#0B1B3B]/15 dark:bg-[#0D9488]/15 dark:text-[#2DD4BF] dark:border-[#0D9488]/35'
                    : 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] dark:bg-[#0D9488]/15 dark:text-[#2DD4BF] dark:border-[#0D9488]/35'
                }`}
              >
                {isAdmin ? (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                ) : (
                  <UserCheck className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
                )}
                {isAdmin ? 'HR Admin' : 'Employee'}
              </span>
            </div>

            {/* Role Selector (Available on both Login and Register) */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Account Type
              </span>
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100/90 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setAccountRole('employee')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    accountRole === 'employee'
                      ? 'bg-gradient-to-r from-[#0F766E] to-[#14B8A6] text-white shadow-md shadow-[#0D9488]/25'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Employee</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountRole('admin')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    accountRole === 'admin'
                      ? 'bg-gradient-to-r from-[#0B1B3B] via-[#13325B] to-[#0D9488] text-white shadow-md shadow-[#0B1B3B]/25'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>HR Admin</span>
                </button>
              </div>
            </div>

        {/* Stepper for Registration */}
        {!isLogin && (
          <div className="flex items-center gap-2">
            {REGISTRATION_STEPS.map((item, idx) => {
              const isCompleted = step > item.id;
              const isCurrent = step === item.id;
              return (
                <React.Fragment key={item.id}>
                  <button
                    type="button"
                    disabled={item.id > step}
                    onClick={() => {
                      if (item.id < step) setStep(item.id);
                    }}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      isCurrent
                        ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488]'
                        : isCompleted
                        ? 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:border-[#0D9488]/40 cursor-pointer'
                        : 'bg-slate-100 text-slate-400 dark:bg-slate-800/80 dark:text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${
                        isCurrent
                          ? 'bg-white/20 text-white'
                          : isCompleted
                          ? 'bg-[#0D9488] text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isCompleted ? <Check className="w-2.5 h-2.5" strokeWidth={3} /> : item.id}
                    </span>
                    <span>{item.label}</span>
                  </button>
                  {idx < REGISTRATION_STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-px ${
                        step > item.id ? 'bg-[#0D9488]' : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {/* Form */}
        <form id="portal-auth-form" onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
          {isLogin ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter work email"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Enter password"
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </>
          ) : step === 1 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Enter full name"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Enter phone number"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Work Email *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter work email"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Location / City *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Enter city or location"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ) : step === 2 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Organization / Company *
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Enter organization name"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Employee ID
                </label>
                <div className="relative">
                  <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={form.employeeId}
                    onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                    placeholder="Enter employee ID (optional)"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Job Title / Role *
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    required
                    value={form.jobTitle}
                    onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                    className={`${selectClass} ${
                      form.jobTitle === '' ? 'text-slate-400 dark:text-slate-500' : ''
                    }`}
                  >
                    <option value="" disabled>
                      Select job title
                    </option>
                    {JOB_TITLE_OPTIONS_BY_ROLE[accountRole].map((title) => (
                      <option
                        key={title}
                        value={title}
                        className="text-[#0F172A] dark:text-white"
                      >
                        {title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Department *
                </label>
                <div className="relative">
                  <Layers className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    required
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className={`${selectClass} ${
                      form.department === '' ? 'text-slate-400 dark:text-slate-500' : ''
                    }`}
                  >
                    <option value="" disabled>
                      Select department
                    </option>
                    {DEPARTMENT_OPTIONS.map((dept) => (
                      <option
                        key={dept}
                        value={dept}
                        className="text-[#0F172A] dark:text-white"
                      >
                        {dept}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={form.password}
                      onChange={(e) => {
                        setForm({ ...form, password: e.target.value });
                        setPasswordError('');
                      }}
                      placeholder="Enter password"
                      className={`${inputClass} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={form.confirmPassword}
                      onChange={(e) => {
                        setForm({ ...form, confirmPassword: e.target.value });
                        setPasswordError('');
                      }}
                      placeholder="Re-enter password"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
              {passwordError && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                  {passwordError}
                </p>
              )}
            </div>
          )}
        </form>

        {/* Buttons */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {!isLogin && step > 1 && (
              <button
                type="button"
                onClick={() => setStep((prev) => prev - 1)}
                className="px-4 py-2.5 text-sm font-semibold text-[#0B1B3B] dark:text-slate-200 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}
            <button
              type="submit"
              form="portal-auth-form"
              className="flex-1 py-3 px-4 text-sm font-semibold text-white bg-gradient-to-r from-[#0B1B3B] via-[#0F4C5C] to-[#0D9488] hover:from-[#132852] hover:via-[#0F766E] hover:to-[#14B8A6] rounded-xl shadow-lg shadow-[#0D9488]/20 transition-all cursor-pointer inline-flex items-center justify-center gap-2 group"
            >
              <span>
                {isLogin
                  ? `Sign In as ${accountRole === 'admin' ? 'HR Admin' : 'Employee'}`
                  : step < 3
                  ? 'Continue'
                  : `Register as ${accountRole === 'admin' ? 'HR Admin' : 'Employee'}`}
              </span>
              <ArrowRight className="w-4 h-4 text-[#99F6E4] transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            {isLogin ? 'New to TalentMetric?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => setAuthMode(isLogin ? 'register' : 'login')}
              className="font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
            >
              {isLogin ? 'Register Now' : 'Sign In'}
            </button>
          </p>

          {/* Clickable Sample Row Below the Line */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={handleApplySample}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-[11.5px] transition-all cursor-pointer group ${
                sampleApplied
                  ? 'bg-gradient-to-r from-[#F0FDFA] to-[#CCFBF1]/60 border-[#5EEAD4] dark:from-[#0D9488]/25 dark:to-[#0EA5E9]/15 dark:border-[#2DD4BF]/50'
                  : 'bg-gradient-to-r from-[#F0FDFA]/80 to-[#EFF6FF]/80 border-[#CCFBF1] hover:border-[#0D9488]/60 hover:from-[#CCFBF1]/50 hover:to-[#E0F2FE]/60 dark:from-[#081529] dark:to-[#0A1F2E] dark:border-slate-700 dark:hover:border-[#2DD4BF]/50'
              }`}
            >
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300 truncate text-left">
                <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0" />
                <span className="truncate">
                  Sample ({accountRole === 'admin' ? 'HR Admin' : 'Employee'}):{' '}
                  <span className="font-semibold text-[#0B1B3B] dark:text-white">
                    {currentSample.fullName}
                  </span>{' '}
                  • {isLogin ? currentSample.email : `${currentSample.jobTitle} • ${currentSample.department}`}
                </span>
              </span>
              <span className="shrink-0 px-2 py-0.5 rounded-md bg-white/90 dark:bg-[#0B1528] border border-[#99F6E4] dark:border-[#0D9488]/40 font-semibold text-[#0F766E] dark:text-[#2DD4BF] group-hover:bg-[#0D9488] group-hover:text-white group-hover:border-[#0D9488] transition-colors">
                {sampleApplied ? 'Filled ✓' : 'Click to fill'}
              </span>
            </button>
          </div>
          </div>
        </div>
        </div>
      </div>

      <p className="relative z-10 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        TalentMetric • Internal Workforce Analytics Platform
      </p>
    </div>
  );
}
