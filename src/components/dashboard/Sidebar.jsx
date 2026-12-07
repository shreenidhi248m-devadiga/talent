import React from 'react';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Target,
  Sparkles,
  GraduationCap,
  FileBarChart,
  MessageSquareWarning,
  Settings,
  Home,
  LogOut,
  X,
} from 'lucide-react';
import { Logo } from '../Logo';

export const ADMIN_SIDEBAR_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    iconBg: 'bg-[#F0FDFA] text-[#0D9488] dark:bg-[#0D9488]/15 dark:text-[#2DD4BF]',
  },
  {
    id: 'employees',
    label: 'Employee Management',
    icon: Users,
    iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
  },
  {
    id: 'performance',
    label: 'Performance Analytics',
    icon: TrendingUp,
    iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    id: 'skill-gaps',
    label: 'Skill Gap Analysis',
    icon: Target,
    iconBg: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400',
  },
  {
    id: 'ai-insights',
    label: 'AI Workforce Insights',
    icon: Sparkles,
    iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
  {
    id: 'training',
    label: 'Training Recommendations',
    icon: GraduationCap,
    iconBg: 'bg-teal-50 text-[#0F766E] dark:bg-teal-500/15 dark:text-[#2DD4BF]',
  },
  {
    id: 'complaints',
    label: 'Complaints',
    icon: MessageSquareWarning,
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: FileBarChart,
    iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    iconBg: 'bg-slate-100 text-[#1E3A6E] dark:bg-slate-800 dark:text-slate-300',
  },
];

export const EMPLOYEE_SIDEBAR_ITEMS = [
  {
    id: 'dashboard',
    label: 'My Dashboard',
    icon: LayoutDashboard,
    iconBg: 'bg-[#F0FDFA] text-[#0D9488] dark:bg-[#0D9488]/15 dark:text-[#2DD4BF]',
  },
  {
    id: 'performance',
    label: 'My Performance',
    icon: TrendingUp,
    iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
  },
  {
    id: 'skill-gaps',
    label: 'My Skill Gaps',
    icon: Target,
    iconBg: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-400',
  },
  {
    id: 'ai-insights',
    label: 'AI Career Insights',
    icon: Sparkles,
    iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
  {
    id: 'training',
    label: 'My Training',
    icon: GraduationCap,
    iconBg: 'bg-teal-50 text-[#0F766E] dark:bg-teal-500/15 dark:text-[#2DD4BF]',
  },
  {
    id: 'complaints',
    label: 'My Complaints',
    icon: MessageSquareWarning,
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    iconBg: 'bg-slate-100 text-[#1E3A6E] dark:bg-slate-800 dark:text-slate-300',
  },
];

export function Sidebar({
  role = 'admin',
  activeTab,
  onSelectTab,
  onGoHome,
  onLogout,
  openComplaintsCount = 0,
  mobileOpen,
  onCloseMobile,
}) {
  const navItems =
    role === 'employee' ? EMPLOYEE_SIDEBAR_ITEMS : ADMIN_SIDEBAR_ITEMS;

  const renderNavList = () => (
    <div className="flex flex-col h-full justify-between">
      <div className="h-1 w-full bg-gradient-to-r from-[#0B1B3B] via-[#0D9488] to-[#2DD4BF] shrink-0" />
      <div className="flex-1 flex flex-col justify-between py-5 px-3.5 overflow-y-auto">
      <div className="space-y-5">
        {/* Brand Logo */}
        <div className="px-2 flex items-center justify-between">
          {onGoHome ? (
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onGoHome();
              }}
              className="text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] cursor-pointer"
              aria-label="Go to TalentMetric landing page"
              title="Go to landing page"
            >
              <Logo size="lg" />
            </button>
          ) : (
            <Logo size="lg" />
          )}
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-[#0B1B3B] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Role Portal Badge */}
        <div className="px-2">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-semibold uppercase tracking-wider bg-gradient-to-r from-[#F0FDFA] to-[#EFF6FF] dark:from-[#0D9488]/20 dark:to-[#0EA5E9]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#99F6E4] dark:border-[#0D9488]/35 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
            {role === 'employee' ? 'Employee Portal' : 'HR Admin Portal'}
          </span>
        </div>

        {/* Primary Menu Items */}
        <nav className="space-y-1.5" aria-label="Dashboard sidebar navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13.5px] font-medium transition-all cursor-pointer text-left group ${
                  active
                    ? 'bg-gradient-to-r from-[#0B1B3B] via-[#0F4C5C] to-[#0D9488] text-white shadow-md shadow-[#0D9488]/20 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-[#F0FDFA]/80 dark:hover:bg-[#0D9488]/10 hover:text-[#0B1B3B] dark:hover:text-white'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                    active ? 'bg-white/15 text-[#99F6E4]' : item.iconBg
                  }`}
                >
                  <Icon className="w-4 h-4" strokeWidth={2} />
                </span>
                <span className="truncate flex-1">{item.label}</span>
                {role !== 'employee' && item.id === 'complaints' && openComplaintsCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full tabular-nums ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                    }`}
                  >
                    {openComplaintsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Home & Logout Items */}
      <div className="pt-4 mt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
        {onGoHome && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onCloseMobile();
              onGoHome();
            }}
            title="Go to Landing Page"
            className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13.5px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-gradient-to-r from-[#F0FDFA] to-[#EFF6FF] dark:from-[#0D9488]/15 dark:to-[#0EA5E9]/10 border border-[#99F6E4] dark:border-[#0D9488]/35 hover:border-[#0D9488] hover:shadow-xs transition-all cursor-pointer group"
          >
            <span className="w-7 h-7 rounded-lg bg-white/90 dark:bg-[#0B1528] border border-[#CCFBF1] dark:border-[#0D9488]/30 flex items-center justify-center shrink-0 text-[#0D9488] dark:text-[#2DD4BF]">
              <Home className="w-4 h-4" strokeWidth={2} />
            </span>
            <span>Home</span>
          </button>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onLogout();
          }}
          className="w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-[13.5px] font-medium text-slate-600 dark:text-slate-300 border border-transparent hover:bg-rose-50/90 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200/80 dark:hover:border-rose-500/30 transition-all cursor-pointer group"
        >
          <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-rose-100 dark:group-hover:bg-rose-500/20 flex items-center justify-center shrink-0 text-slate-500 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
            <LogOut className="w-4 h-4" strokeWidth={1.9} />
          </span>
          <span>Logout</span>
        </button>
      </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-gradient-to-b from-white via-[#F9FEFD] to-[#F0FDFA]/70 dark:from-[#0B1528] dark:via-[#091324] dark:to-[#071A26] border-r border-slate-200/90 dark:border-slate-800 z-30">
        {renderNavList()}
      </aside>

      {/* Mobile Drawer Backdrop & Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B1B3B]/45 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-64 max-w-[80vw] bg-gradient-to-b from-white via-[#F9FEFD] to-[#F0FDFA]/70 dark:from-[#0B1528] dark:via-[#091324] dark:to-[#071A26] border-r border-slate-200 dark:border-slate-800 h-full shadow-2xl z-10">
            {renderNavList()}
          </aside>
        </div>
      )}
    </>
  );
}
