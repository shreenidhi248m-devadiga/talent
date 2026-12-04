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
    'w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300/90 dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all';

  const selectClass = `${inputClass} pr-9 appearance-none cursor-pointer`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060E1F] flex flex-col justify-between p-4 sm:p-6">
      <div className="flex items-center justify-between max-w-5xl w-full mx-auto">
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
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0D9488] dark:hover:text-[#2DD4BF] hover:border-[#0D9488]/40 transition-colors cursor-pointer"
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
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-[#2DD4BF] cursor-pointer"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div
        className={`w-full ${
          isLogin ? 'max-w-md' : 'max-w-xl'
        } mx-auto my-8 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-[0_20px_50px_-15px_rgba(11,27,59,0.12)] p-6 sm:p-8 space-y-5`}
      >
        {/* Title */}
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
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
                  accountRole === 'admin' ? 'HR Admin' : 'Employee'
                } account.`}
          </p>
        </div>

        {/* Role Selector (Available on both Login and Register) */}
        <div className="space-y-1.5">
          <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Account Type
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100/90 dark:bg-[#081020] border border-slate-200/80 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setAccountRole('employee')}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                accountRole === 'employee'
                  ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488] shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Employee</span>
            </button>
            <button
              type="button"
              onClick={() => setAccountRole('admin')}
              className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                accountRole === 'admin'
                  ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488] shadow-2xs'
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
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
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
              className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-all cursor-pointer inline-flex items-center justify-center gap-2 group"
            >
              <span>
                {isLogin
                  ? `Sign In as ${accountRole === 'admin' ? 'HR Admin' : 'Employee'}`
                  : step < 3
                  ? 'Continue'
                  : `Register as ${accountRole === 'admin' ? 'HR Admin' : 'Employee'}`}
              </span>
              <ArrowRight className="w-4 h-4 text-[#14B8A6] dark:text-white transition-transform group-hover:translate-x-0.5" />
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
              className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl border text-[11px] transition-all cursor-pointer group ${
                sampleApplied
                  ? 'bg-[#F0FDFA] border-[#99F6E4] dark:bg-[#0D9488]/15 dark:border-[#0D9488]/40'
                  : 'bg-slate-50/80 border-slate-200/90 hover:bg-[#F0FDFA]/60 hover:border-[#0D9488]/50 dark:bg-[#081020] dark:border-slate-800 dark:hover:bg-[#0D9488]/10'
              }`}
            >
              <span className="text-slate-500 dark:text-slate-400 truncate text-left">
                Sample ({accountRole === 'admin' ? 'HR Admin' : 'Employee'}):{' '}
                <span className="font-medium text-[#0B1B3B] dark:text-slate-200">
                  {currentSample.fullName}
                </span>{' '}
                • {isLogin ? currentSample.email : `${currentSample.jobTitle} • ${currentSample.department}`}
              </span>
              <span className="shrink-0 font-semibold text-[#0D9488] dark:text-[#2DD4BF] group-hover:underline">
                {sampleApplied ? 'Filled ✓' : 'Click to fill'}
              </span>
            </button>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400">
        TalentMetric • Internal Workforce Analytics Platform
      </p>
    </div>
  );
}
