import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Lock, Mail, Building2, User } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1B3B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidth} rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-fade-up`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function AuthModal({ mode, onClose, onSwitchMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    company: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    setSubmitted(false);
  }, [mode]);

  const isLogin = mode === 'login';

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between">
        <Logo size="sm" />
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {submitted ? (
        <div className="p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center mx-auto text-[#0D9488]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#0B1B3B]">
            {isLogin ? 'Workspace Authentication Ready' : 'Your TalentMetric Trial Is Ready'}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isLogin
              ? `Welcome back. Verification instructions have been prepared for ${form.email}.`
              : `Thank you${form.fullName ? `, ${form.fullName}` : ''}. An onboarding workspace setup link has been sent to ${form.email}.`}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] rounded-xl transition-colors cursor-pointer"
          >
            Return to TalentMetric
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-[#0B1B3B]">
              {isLogin ? 'Sign in to TalentMetric' : 'Get started with TalentMetric'}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {isLogin
                ? 'Access your organization’s workforce analytics workspace.'
                : 'Start analyzing employee performance and skill gaps in minutes.'}
            </p>
          </div>

          {!isLogin && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Organization
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Work Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] rounded-xl transition-colors cursor-pointer"
          >
            {isLogin ? 'Sign In' : 'Create Workspace'}
          </button>

          <p className="text-center text-xs text-slate-500 pt-1">
            {isLogin ? 'New to TalentMetric?' : 'Already have a workspace?'}{' '}
            <button
              type="button"
              onClick={() => onSwitchMode(isLogin ? 'signup' : 'login')}
              className="font-semibold text-[#0D9488] hover:text-[#0F766E] cursor-pointer"
            >
              {isLogin ? 'Get Started' : 'Login'}
            </button>
          </p>
        </form>
      )}
    </ModalBackdrop>
  );
}

export function ContactModal({ onClose }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    teamSize: '250–1,000 employees',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-lg">
      <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#0B1B3B]">Contact TalentMetric</h3>
          <p className="text-xs text-slate-500">
            Schedule a tailored workforce analytics walkthrough.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close contact dialog"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {sent ? (
        <div className="p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center mx-auto text-[#0D9488]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-[#0B1B3B]">Inquiry Received</h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            Thank you, {form.name}. Our enterprise HR solutions team will follow up at{' '}
            <span className="font-medium text-[#0B1B3B]">{form.email}</span> within one business
            day.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] rounded-xl transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jordan Lee"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Work Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jordan@enterprise.com"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Workforce Size
            </label>
            <select
              value={form.teamSize}
              onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
            >
              <option>50–250 employees</option>
              <option>250–1,000 employees</option>
              <option>1,000–5,000 employees</option>
              <option>5,000+ employees</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              How can we help?
            </label>
            <textarea
              rows={3}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us about your performance analytics or skill-gap goals..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] rounded-xl transition-colors cursor-pointer"
          >
            Send Inquiry
          </button>
        </form>
      )}
    </ModalBackdrop>
  );
}

export function LegalModal({ type, onClose }) {
  const isPrivacy = type === 'privacy';

  return (
    <ModalBackdrop onClose={onClose} maxWidth="max-w-xl">
      <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#0B1B3B]">
          {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0B1B3B] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close legal dialog"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 max-h-[65vh] overflow-y-auto space-y-4 text-sm text-slate-600 leading-relaxed">
        {isPrivacy ? (
          <>
            <p className="text-xs font-medium text-slate-400">Effective Date: December 2026</p>
            <p>
              TalentMetric processes workforce performance and skill records strictly on behalf of
              authorized customer organizations to generate analytics, skill gap benchmarks, and
              training recommendations.
            </p>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] mb-1">1. Data Governance & Security</h4>
              <p>
                Customer workforce data is encrypted in transit and at rest, logically isolated by
                tenant, and never shared with third-party advertisers or external data brokers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] mb-1">2. AI Model Processing</h4>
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
              <h4 className="font-semibold text-[#0B1B3B] mb-1">1. Authorized Organizational Use</h4>
              <p>
                TalentMetric provides decision-support analytics for HR and leadership teams.
                Organizations retain full responsibility for human review of personnel decisions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#0B1B3B] mb-1">2. Intellectual Property</h4>
              <p>
                Organizations retain full ownership of all uploaded employee data; TalentMetric
                retains ownership of its analytics engine, interface, and AI scoring methodology.
              </p>
            </div>
          </>
        )}
      </div>

      <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2 text-sm font-semibold text-white bg-[#0B1B3B] hover:bg-[#132852] rounded-lg transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalBackdrop>
  );
}
