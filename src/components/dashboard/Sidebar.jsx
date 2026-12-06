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
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'employees', label: 'Employee Management', icon: Users },
  { id: 'performance', label: 'Performance Analytics', icon: TrendingUp },
  { id: 'skill-gaps', label: 'Skill Gap Analysis', icon: Target },
  { id: 'ai-insights', label: 'AI Workforce Insights', icon: Sparkles },
  { id: 'training', label: 'Training Recommendations', icon: GraduationCap },
  { id: 'complaints', label: 'Complaints', icon: MessageSquareWarning },
  { id: 'reports', label: 'Reports', icon: FileBarChart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const EMPLOYEE_SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'My Dashboard', icon: LayoutDashboard },
  { id: 'performance', label: 'My Performance', icon: TrendingUp },
  { id: 'skill-gaps', label: 'My Skill Gaps', icon: Target },
  { id: 'ai-insights', label: 'AI Career Insights', icon: Sparkles },
  { id: 'training', label: 'My Training', icon: GraduationCap },
  { id: 'complaints', label: 'My Complaints', icon: MessageSquareWarning },
  { id: 'settings', label: 'Settings', icon: Settings },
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
    <div className="flex flex-col h-full justify-between py-5 px-3.5">
      <div className="space-y-6">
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
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold uppercase tracking-wider bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0F766E] dark:text-[#2DD4BF] border border-[#CCFBF1] dark:border-[#0D9488]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF]" />
            {role === 'employee' ? 'Employee Portal' : 'HR Admin Portal'}
          </span>
        </div>

        {/* Primary Menu Items */}
        <nav className="space-y-1" aria-label="Dashboard sidebar navigation">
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
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium transition-all cursor-pointer text-left ${
                  active
                    ? 'bg-[#0B1B3B] text-white dark:bg-[#0D9488] shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/90 dark:hover:bg-slate-800/70 hover:text-[#0B1B3B] dark:hover:text-white'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-[#2DD4BF] dark:text-white' : 'text-slate-400 dark:text-slate-400'
                  }`}
                  strokeWidth={1.9}
                />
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
      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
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
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA]/80 dark:bg-[#0D9488]/10 border border-[#CCFBF1] dark:border-[#0D9488]/30 hover:bg-[#CCFBF1]/60 dark:hover:bg-[#0D9488]/20 transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" strokeWidth={2} />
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
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-[#0B1B3B] dark:hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0 text-slate-400" strokeWidth={1.9} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-white dark:bg-[#0B1528] border-r border-slate-200/90 dark:border-slate-800 z-30">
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
          <aside className="relative w-64 max-w-[80vw] bg-white dark:bg-[#0B1528] border-r border-slate-200 dark:border-slate-800 h-full shadow-2xl z-10">
            {renderNavList()}
          </aside>
        </div>
      )}
    </>
  );
}
