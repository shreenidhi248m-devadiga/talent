import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Lock,
  Mail,
  Building2,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
  Sparkles,
  BarChart3,
  Target,
  ArrowRight,
  Clock,
  Phone,
  Briefcase,
  Users,
  Layers,
} from 'lucide-react';
import { Logo } from './Logo';

function ModalBackdrop({ onClose, children, maxWidth = 'max-w-md' }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1B3B]/60 dark:bg-black/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} rounded-2xl bg-white dark:bg-[#0B1528] border-2 border-[#0B1B3B] dark:border-slate-500 shadow-[0_25px_60px_-15px_rgba(11,27,59,0.35)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] overflow-hidden animate-fade-up my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

const ENTERPRISE_HIGHLIGHTS = [
  {
    icon: BarChart3,
    title: 'Unified Performance Intelligence',
    desc: 'Track team & department KPIs against live benchmarks.',
  },
  {
    icon: Target,
    title: 'Automated Skill Gap Mapping',
    desc: 'Compare role requirements to current team proficiency.',
  },
  {
    icon: Sparkles,
    title: 'AI Training Recommendations',
    desc: 'Match every skill gap to targeted development programs.',
  },
];

export function AuthModal({ mode, onClose, onSwitchMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    jobTitle: '',
    company: '',
    department: 'Human Resources',
    teamSize: '251–1,000 employees',
    focusArea: 'Full Workforce Intelligence',
    password: '',
    confirmPassword: '',
  });

  useEffect(() => {
    setSubmitted(false);
    setShowPassword(false);
    setPasswordError('');
  }, [mode]);

  const isLogin = mode === 'login';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && form.password !== form.confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setPasswordError('');
    setSubmitted(true);
  };

  const inputClass =
    'w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300/90 dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all';

  const selectClass =
    'w-full pl-9 pr-3 py-2 text-sm bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white border border-slate-300/90 dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all';

  return (
    <ModalBackdrop onClose={onClose} maxWidth={isLogin ? 'max-w-2xl' : 'max-w-4xl'}>
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Enterprise Context Panel */}
        <div className="hidden md:flex md:col-span-4 flex-col justify-between bg-[#0B1B3B] dark:bg-[#081020] text-white p-7 border-r border-slate-800 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundSize: '28px 28px',
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-6">
            <Logo light size="md" />

            <div className="space-y-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                {isLogin ? 'Account Access' : 'Organization Registration'}
              </span>
              <h3 className="text-xl font-bold tracking-tight leading-snug text-white">
                {isLogin
                  ? 'Welcome back to your workforce intelligence hub.'
                  : 'Turn workforce data into smarter decisions.'}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isLogin
                  ? 'Sign in to review employee performance trends and skill recommendations.'
                  : 'Complete your registration with personal and workforce details to initialize your TalentMetric analytics environment.'}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {ENTERPRISE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 text-[#2DD4BF] mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">{item.title}</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#2DD4BF] shrink-0" />
            <span>Encrypted &amp; tenant-isolated workforce records</span>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-8 flex flex-col max-h-[88vh]">
          {/* Top Header */}
          <div className="px-6 pt-5 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
            <div className="md:hidden">
              <Logo size="sm" />
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Lock className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{isLogin ? 'Secure Account Sign-In' : 'New Organization Registration'}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {submitted ? (
            <div className="p-8 sm:p-10 text-center space-y-5 my-auto overflow-y-auto">
              <div className="w-12 h-12 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#99F6E4] dark:border-[#0D9488]/30 flex items-center justify-center mx-auto text-[#0D9488] dark:text-[#2DD4BF]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#0B1B3B] dark:text-white">
                  {isLogin ? 'Account Verification Sent' : 'Registration Completed Successfully'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
                  {isLogin
                    ? `We’ve prepared a secure session verification for ${form.email}.`
                    : `Thank you, ${form.fullName} (${form.jobTitle}). Your registration for ${form.company} (${form.department} • ${form.teamSize}) has been recorded, and confirmation details have been sent to ${form.email}.`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full max-w-xs py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer"
              >
                Return to TalentMetric
              </button>
            </div>
          ) : (
            <div className="p-6 sm:p-7 space-y-5 overflow-y-auto">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
                  {isLogin ? 'Sign in to TalentMetric' : 'Register your organization & team'}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {isLogin
                    ? 'Enter your credentials to access your performance and skill analytics.'
                    : 'Provide your personal, role, and employee workforce details to get started.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <>
                    {/* Section 1: Personal & Contact Details */}
                    <div className="space-y-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                        1. Personal &amp; Role Details
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Full Name
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              required
                              value={form.fullName}
                              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                              placeholder="Sarah Jenkins"
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Job Title / Designation
                          </label>
                          <div className="relative">
                            <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              required
                              value={form.jobTitle}
                              onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                              placeholder="HR Operations Manager"
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Work Email
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="email"
                              required
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              placeholder="s.jenkins@northstar.io"
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="tel"
                              required
                              value={form.phone}
                              onChange={(e) => setForm({ ...form, phone: e.target.value })}
                              placeholder="+1 (555) 234-5678"
                              className={inputClass}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: Organization & Employee Profile */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                        2. Employee &amp; Organization Details
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Organization Name
                          </label>
                          <div className="relative">
                            <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              required
                              value={form.company}
                              onChange={(e) => setForm({ ...form, company: e.target.value })}
                              placeholder="Northstar Systems"
                              className={inputClass}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Primary Department
                          </label>
                          <div className="relative">
                            <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <select
                              value={form.department}
                              onChange={(e) => setForm({ ...form, department: e.target.value })}
                              className={selectClass}
                            >
                              <option>Human Resources</option>
                              <option>Engineering</option>
                              <option>Product &amp; Design</option>
                              <option>Revenue &amp; Sales</option>
                              <option>Operations</option>
                              <option>All Departments</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Total Employees
                          </label>
                          <div className="relative">
                            <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <select
                              value={form.teamSize}
                              onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                              className={selectClass}
                            >
                              <option>1–50 employees</option>
                              <option>51–250 employees</option>
                              <option>251–1,000 employees</option>
                              <option>1,000+ employees</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Primary Analytics Focus
                          </label>
                          <div className="relative">
                            <Target className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <select
                              value={form.focusArea}
                              onChange={(e) => setForm({ ...form, focusArea: e.target.value })}
                              className={selectClass}
                            >
                              <option>Full Workforce Intelligence</option>
                              <option>Employee Performance Analytics</option>
                              <option>Skill Gap Analysis</option>
                              <option>Smart Training Recommendations</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {isLogin && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Work Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="s.jenkins@northstar.io"
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {/* Password Fields */}
                <div className={isLogin ? '' : 'pt-2 border-t border-slate-100 dark:border-slate-800'}>
                  <div className={`grid grid-cols-1 ${isLogin ? '' : 'sm:grid-cols-2'} gap-3`}>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Password
                        </label>
                        {!isLogin && (
                          <span className="text-[11px] text-slate-400">Min. 6 chars</span>
                        )}
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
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
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {!isLogin && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={form.confirmPassword}
                            onChange={(e) => {
                              setForm({ ...form, confirmPassword: e.target.value });
                              setPasswordError('');
                            }}
                            placeholder="Confirm password"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  {passwordError && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {passwordError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-2 group mt-1"
                >
                  <span>{isLogin ? 'Sign In' : 'Complete Registration'}</span>
                  <ArrowRight className="w-4 h-4 text-[#14B8A6] dark:text-white transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>

              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                {isLogin ? 'New to TalentMetric?' : 'Already registered?'}{' '}
                <button
                  type="button"
                  onClick={() => onSwitchMode(isLogin ? 'signup' : 'login')}
                  className="font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                >
                  {isLogin ? 'Register Now' : 'Login'}
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function ContactModal({ onClose }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: '',
    teamSize: '250–1,000 employees',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass =
    'w-full px-3 py-2.5 text-sm bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300/90 dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all';

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-lg">
      <div className="px-6 py-4 bg-slate-50/80 dark:bg-[#081020] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            Enterprise Advisory
          </span>
          <h3 className="text-lg font-bold text-[#0B1B3B] dark:text-white leading-tight">
            Schedule a TalentMetric Walkthrough
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Close contact dialog"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {sent ? (
        <div className="p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#99F6E4] dark:border-[#0D9488]/30 flex items-center justify-center mx-auto text-[#0D9488] dark:text-[#2DD4BF]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-[#0B1B3B] dark:text-white">
            Advisory Request Confirmed
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Thank you, {form.name}. Our workforce analytics specialists will contact{' '}
            <span className="font-semibold text-[#0B1B3B] dark:text-white">{form.email}</span>{' '}
            within one business day.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jordan Lee"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Work Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jordan@enterprise.com"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Role / Title
              </label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="VP of People & HR"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Workforce Size
              </label>
              <select
                value={form.teamSize}
                onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                className={inputClass}
              >
                <option>50–250 employees</option>
                <option>250–1,000 employees</option>
                <option>1,000–5,000 employees</option>
                <option>5,000+ employees</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Primary Objectives
            </label>
            <textarea
              rows={3}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Share your goals around performance analytics, skill-gap mapping, or training recommendations..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
              Response within 1 business day
            </span>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>Request Walkthrough</span>
              <ArrowRight className="w-4 h-4 text-[#14B8A6] dark:text-white transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </form>
      )}
    </ModalBackdrop>
  );
}

export function LegalModal({ type, onClose }) {
  const isPrivacy = type === 'privacy';

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-xl">
      <div className="px-6 py-4 bg-slate-50/80 dark:bg-[#081020] border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            Legal &amp; Governance
          </span>
          <h3 className="text-lg font-bold text-[#0B1B3B] dark:text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Close legal dialog"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 max-h-[65vh] overflow-y-auto space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {isPrivacy ? (
          <>
            <p className="text-xs font-medium text-slate-400">Effective Date: December 2026</p>
            <p>
              TalentMetric processes workforce performance and skill records strictly on behalf of
              authorized customer organizations to generate analytics, skill gap benchmarks, and
              training recommendations.
            </p>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] dark:text-white mb-1">
                1. Data Governance &amp; Security
              </h4>
              <p>
                Customer workforce data is encrypted in transit and at rest, logically isolated by
                tenant, and never shared with third-party advertisers or external data brokers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] dark:text-white mb-1">
                2. AI Model Processing
              </h4>
              <p>
                AI workforce insights operate solely within your organization’s dedicated analytical
                boundary to surface skill trends and learning recommendations.
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="text-xs font-medium text-slate-400">Last Updated: December 2026</p>
            <p>
              By accessing or using the TalentMetric platform, you agree to comply with enterprise
              subscription terms, acceptable use guidelines, and applicable employment data
              regulations.
            </p>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] dark:text-white mb-1">
                1. Authorized Organizational Use
              </h4>
              <p>
                TalentMetric provides decision-support analytics for HR and leadership teams.
                Organizations retain full responsibility for human review of personnel decisions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] dark:text-white mb-1">
                2. Intellectual Property
              </h4>
              <p>
                Organizations retain full ownership of all uploaded employee data; TalentMetric
                retains ownership of its analytics engine, interface, and AI scoring methodology.
              </p>
            </div>
          </>
        )}
      </div>

      <div className="px-6 py-4 bg-slate-50 dark:bg-[#081020] border-t border-slate-100 dark:border-slate-800 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalBackdrop>
  );
}
