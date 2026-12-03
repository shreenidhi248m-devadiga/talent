import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Lock,
  Mail,
  Building2,
  User,
  Phone,
  Briefcase,
  MapPin,
  Hash,
  Layers,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Check,
  Clock,
  ChevronDown,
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
        className={`relative w-full ${maxWidth} rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-700 shadow-[0_25px_60px_-15px_rgba(11,27,59,0.28)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.75)] overflow-hidden animate-fade-up my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

const JOB_TITLE_OPTIONS = [
  'CHRO / Chief People Officer',
  'VP of Human Resources',
  'HR Director',
  'HR Manager',
  'Talent & L&D Lead',
  'People Analytics Specialist',
  'HR Business Partner',
  'Engineering Manager',
  'Product Manager',
  'Department Head / Director',
  'Team Lead / Supervisor',
  'Individual Contributor / Specialist',
];

const DEPARTMENT_OPTIONS = [
  'Human Resources',
  'Engineering',
  'Product & Design',
  'Revenue & Sales',
  'Customer Success',
  'Operations',
  'Executive Leadership',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  employeeId: '',
  jobTitle: '',
  department: '',
  location: '',
  password: '',
  confirmPassword: '',
};

const SAMPLE_REGISTRATION_DATA = {
  fullName: 'Priya Nair',
  email: 'priya.nair@northstar.io',
  phone: '+91 98450 12345',
  company: 'Northstar Systems',
  employeeId: 'EMP-1042',
  jobTitle: 'HR Manager',
  department: 'Human Resources',
  location: 'Bengaluru, India',
  password: 'TalentMetric@2026',
  confirmPassword: 'TalentMetric@2026',
};

const REGISTRATION_STEPS = [
  { id: 1, label: 'Personal' },
  { id: 2, label: 'Role & Org' },
  { id: 3, label: 'Security' },
];

export function AuthModal({ mode, onClose, onSwitchMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [sampleApplied, setSampleApplied] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    setSubmitted(false);
    setStep(1);
    setShowPassword(false);
    setPasswordError('');
    setSampleApplied(false);
    setForm(INITIAL_FORM);
  }, [mode]);

  const handleApplySample = () => {
    setForm(SAMPLE_REGISTRATION_DATA);
    setPasswordError('');
    setSampleApplied(true);
  };

  const isLogin = mode === 'login';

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
    setPasswordError('');
    setSubmitted(true);
  };

  const inputClass =
    'w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50/70 dark:bg-[#081020] text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-300/90 dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all';

  const selectClass = `${inputClass} pr-9 appearance-none cursor-pointer`;

  return (
    <ModalBackdrop onClose={onClose} maxWidth={isLogin ? 'max-w-md' : 'max-w-xl'}>
      {/* Clean Header */}
      <div className="px-6 sm:px-7 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <Logo size="sm" />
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
        <div className="p-7 sm:p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-full bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#99F6E4] dark:border-[#0D9488]/30 flex items-center justify-center mx-auto text-[#0D9488] dark:text-[#2DD4BF]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold text-[#0B1B3B] dark:text-white">
              {isLogin ? 'Sign-In Verified' : 'Registration Completed'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {isLogin
                ? `Welcome back. Verification instructions have been sent to ${form.email}.`
                : `Thank you, ${form.fullName}. Confirmation has been sent to ${form.email}.`}
            </p>
          </div>

          {!isLogin && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-[#081020] p-4 text-left text-xs space-y-2">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Name</span>
                <span className="font-semibold text-[#0B1B3B] dark:text-white text-right">
                  {form.fullName} {form.employeeId ? `(${form.employeeId})` : ''}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Role &amp; Department</span>
                <span className="font-semibold text-[#0B1B3B] dark:text-white text-right">
                  {form.jobTitle} • {form.department}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Organization</span>
                <span className="font-semibold text-[#0B1B3B] dark:text-white text-right">
                  {form.company}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-slate-500 dark:text-slate-400">Contact &amp; City</span>
                <span className="font-semibold text-[#0B1B3B] dark:text-white text-right">
                  {form.phone} • {form.location}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="p-6 sm:p-7 space-y-6">
          {/* Heading + Clean Stepper */}
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-[#0B1B3B] dark:text-white">
                {isLogin
                  ? 'Sign in to TalentMetric'
                  : step === 1
                  ? 'Personal Information'
                  : step === 2
                  ? 'Role & Organization'
                  : 'Account Security'}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {isLogin
                  ? 'Enter your email and password to sign in.'
                  : step === 1
                  ? 'Step 1 of 3 — Enter your personal and contact details.'
                  : step === 2
                  ? 'Step 2 of 3 — Select your job title, department, and organization.'
                  : 'Step 3 of 3 — Create a password and confirm your details.'}
              </p>
            </div>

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
          </div>

          {/* Form Fields */}
          <form id="auth-modal-form" onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
            {!isLogin && step === 1 && (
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
            )}

            {!isLogin && step === 2 && (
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
                      {JOB_TITLE_OPTIONS.map((title) => (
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
            )}

            {!isLogin && step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Password *
                      </label>
                      <span className="text-[11px] text-slate-400">Min. 6 chars</span>
                    </div>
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
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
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

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-[#081020] p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-700/80 pb-2">
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400">
                      Summary
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-0.5">
                    <p className="text-slate-600 dark:text-slate-300 truncate">
                      <span className="text-slate-400">Name:</span>{' '}
                      <strong className="text-[#0B1B3B] dark:text-white">{form.fullName}</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 truncate">
                      <span className="text-slate-400">Email:</span>{' '}
                      <strong className="text-[#0B1B3B] dark:text-white">{form.email}</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 truncate">
                      <span className="text-slate-400">Organization:</span>{' '}
                      <strong className="text-[#0B1B3B] dark:text-white">{form.company}</strong>
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 truncate">
                      <span className="text-slate-400">Role:</span>{' '}
                      <strong className="text-[#0B1B3B] dark:text-white">
                        {form.jobTitle} ({form.department})
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isLogin && (
              <div className="space-y-4">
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
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>

          {/* Clean Footer Actions */}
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
                form="auth-modal-form"
                className="flex-1 py-2.5 px-4 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-xl shadow-xs transition-all cursor-pointer inline-flex items-center justify-center gap-2 group"
              >
                <span>
                  {isLogin ? 'Sign In' : step < 3 ? 'Continue' : 'Complete Registration'}
                </span>
                <ArrowRight className="w-4 h-4 text-[#14B8A6] dark:text-white transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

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

            {/* Minimal Clickable Sample Row (Registration & Login) */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={handleApplySample}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl border text-[11px] transition-all cursor-pointer group ${
                  sampleApplied
                    ? 'bg-[#F0FDFA] border-[#99F6E4] dark:bg-[#0D9488]/15 dark:border-[#0D9488]/40'
                    : 'bg-slate-50/80 border-slate-200/90 hover:bg-[#F0FDFA]/60 hover:border-[#0D9488]/50 dark:bg-[#081020] dark:border-slate-800 dark:hover:bg-[#0D9488]/10 dark:hover:border-[#0D9488]/40'
                }`}
              >
                <span className="text-slate-500 dark:text-slate-400 truncate text-left">
                  Sample:{' '}
                  <span className="font-medium text-[#0B1B3B] dark:text-slate-200">
                    Priya Nair
                  </span>{' '}
                  • {isLogin ? 'priya.nair@northstar.io' : 'HR Manager • Northstar Systems'}
                </span>
                <span
                  className={`shrink-0 font-semibold ${
                    sampleApplied
                      ? 'text-[#0F766E] dark:text-[#2DD4BF]'
                      : 'text-[#0D9488] dark:text-[#2DD4BF] group-hover:underline'
                  }`}
                >
                  {sampleApplied ? 'Filled ✓' : 'Click to fill'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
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
              <div className="relative">
                <select
                  value={form.teamSize}
                  onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                  className={`${inputClass} pr-9 appearance-none cursor-pointer`}
                >
                  <option>50–250 employees</option>
                  <option>250–1,000 employees</option>
                  <option>1,000–5,000 employees</option>
                  <option>5,000+ employees</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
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
