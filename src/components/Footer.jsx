import React from 'react';
import { Logo } from './Logo';

export function Footer({ onOpenContact, onOpenLegal, onOpenAuth }) {
  return (
    <footer id="contact" className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-block">
              <Logo size="lg" />
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              AI-powered workforce analytics helping organizations understand employee performance,
              close critical skill gaps, and recommend high-impact training programs.
            </p>
            <p className="text-xs font-medium text-[#0F766E]">
              Turn Workforce Data Into Smarter Decisions.
            </p>
          </div>

          {/* Product Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1B3B]">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a href="#features" className="hover:text-[#0B1B3B] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#0B1B3B] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#dashboard-preview" className="hover:text-[#0B1B3B] transition-colors">
                  Analytics Preview
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  Get Started
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1B3B]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a href="#about" className="hover:text-[#0B1B3B] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  Customer Login
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0B1B3B]">
              Legal & Governance
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-7 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TalentMetric Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
