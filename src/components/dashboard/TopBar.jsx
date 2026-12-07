import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Calendar,
  Menu,
  Sun,
  Moon,
  X,
  MessageSquareWarning,
  Check,
  User,
  LogOut,
  ChevronDown,
  Camera,
} from 'lucide-react';
export function TopBar({
  pageTitle,
  searchQuery,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  onOpenMobileSidebar,
  onOpenComplaint,
  onOpenProfileSettings,
  onViewPhoto,
  onLogout,
  notifications = [],
  readNotificationIds = [],
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  adminUser,
}) {
  const isEmployee = adminUser?.role === 'employee';
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [expandedNotifId, setExpandedNotifId] = useState(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    setExpandedNotifId(null);
    setProfileOpen(false);
  }, [adminUser?.role, adminUser?.email]);

  const unreadCount = notifications.filter((n) => !readNotificationIds.includes(n.id)).length;

  useEffect(() => {
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const initials = (adminUser?.fullName || 'Priya Nair')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 h-16 bg-gradient-to-r from-[#E6FAF6] via-[#F0FDFA] to-[#E8F4FF] dark:from-[#0B1830] dark:via-[#0B2239] dark:to-[#092C38] backdrop-blur-md border-b border-[#99F6E4]/65 dark:border-[#0D9488]/30 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Mobile Menu Toggle + Page Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-lg border border-[#CCFBF1] dark:border-slate-700 bg-white/80 dark:bg-[#081020]/80 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"
          aria-label="Open navigation sidebar"
        >
          <Menu className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <span className="text-[13px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 truncate block">
            {isEmployee ? 'Employee Workspace' : 'HR Admin Workspace'}
          </span>
        </div>
      </div>

      {/* Center/Right: Search + Date + Theme + Notifications + Admin Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Search Bar */}
        <div className="relative hidden md:block w-56 lg:w-68">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            className="w-full pl-9 pr-8 py-1.5 text-sm bg-white/85 dark:bg-[#081020]/85 text-[#0F172A] dark:text-white placeholder:text-slate-400 border border-[#CCFBF1] dark:border-slate-700 rounded-xl focus:outline-none focus:bg-white dark:focus:bg-[#0D1A30] focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B1B3B] dark:hover:text-white cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Current Date */}
        <div className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 dark:bg-[#081020]/85 border border-[#CCFBF1] dark:border-slate-700 text-[13px] font-medium text-slate-600 dark:text-slate-300">
          <Calendar className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
          <span>{formattedDate}</span>
        </div>

        {/* Complaint Button (Employees only) */}
        {isEmployee && onOpenComplaint && (
          <button
            type="button"
            onClick={onOpenComplaint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#CCFBF1] dark:border-slate-700 bg-white/85 dark:bg-[#081020]/85 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-white hover:text-[#0D9488] dark:hover:text-[#2DD4BF] hover:border-[#0D9488]/40 transition-colors cursor-pointer"
            aria-label="Submit a complaint"
            title="Submit a complaint"
          >
            <MessageSquareWarning className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
            <span>Complaint</span>
          </button>
        )}

        {/* Dark Mode Toggle */}
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="p-2 rounded-xl border border-[#CCFBF1] dark:border-slate-700 bg-white/85 dark:bg-[#081020]/85 text-slate-600 dark:text-slate-300 hover:bg-white hover:text-[#0B1B3B] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative p-2 rounded-xl border border-[#CCFBF1] dark:border-slate-700 bg-white/85 dark:bg-[#081020]/85 text-slate-600 dark:text-slate-300 hover:bg-white hover:text-[#0B1B3B] dark:hover:text-white transition-colors cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0D9488] ring-2 ring-white dark:ring-[#081020]" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-700/80 shadow-lg overflow-hidden z-40 animate-fade-up">
              {/* Compact Header */}
              <div className="px-3.5 py-2.5 bg-slate-50/75 dark:bg-[#081020] border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#0B1B3B] dark:text-white">
                  Notifications{unreadCount > 0 ? ` (${unreadCount})` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => onMarkAllNotificationsRead?.(notifications.map((n) => n.id))}
                  disabled={unreadCount === 0}
                  className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                    unreadCount === 0
                      ? 'text-slate-400 dark:text-slate-500 cursor-default'
                      : 'text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  Clear
                </button>
              </div>

              {/* Single-line List (Click item to expand full details) */}
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80 max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="px-3.5 py-4 text-xs text-center text-slate-400">
                    No notifications yet.
                  </p>
                ) : (
                  notifications.map((item) => {
                    const isRead = readNotificationIds.includes(item.id);
                    const isExpanded = expandedNotifId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onMarkNotificationRead?.(item.id);
                          setExpandedNotifId(isExpanded ? null : item.id);
                        }}
                        aria-expanded={isExpanded}
                        className={`w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer ${
                          isRead
                            ? 'bg-white dark:bg-[#0B1528] hover:bg-slate-50/70 dark:hover:bg-slate-800/30'
                            : 'bg-[#F0FDFA]/35 dark:bg-[#0D9488]/5 hover:bg-[#F0FDFA]/65 dark:hover:bg-[#0D9488]/10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                isRead
                                  ? 'bg-slate-300 dark:bg-slate-600'
                                  : 'bg-[#0D9488] dark:bg-[#2DD4BF]'
                              }`}
                            />
                            <p
                              className={`text-[13.5px] font-semibold truncate ${
                                isRead
                                  ? 'text-slate-600 dark:text-slate-300'
                                  : 'text-[#0B1B3B] dark:text-white'
                              }`}
                            >
                              {item.title}
                            </p>
                          </div>
                          <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                            {item.time}
                          </span>
                        </div>

                        {isExpanded && (
                          <p className="text-[12.5px] text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5 pl-3.5">
                            {item.desc}
                          </p>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile & Dropdown Menu (Profile, View Photo if set, Log Out) */}
        <div
          ref={profileRef}
          className="relative pl-2.5 border-l border-[#99F6E4]/70 dark:border-slate-700/80 shrink-0"
        >
          <button
            type="button"
            onClick={() => {
              setNotifOpen(false);
              setProfileOpen((prev) => !prev);
            }}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            aria-label="Open account menu"
            className="flex items-center gap-2 px-1.5 py-1 rounded-xl hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors cursor-pointer text-left leading-tight whitespace-nowrap"
          >
            {adminUser?.avatarUrl ? (
              <img
                src={adminUser.avatarUrl}
                alt={adminUser?.fullName || 'Profile photo'}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[#CCFBF1] dark:ring-[#0D9488]/30 shrink-0"
              />
            ) : (
              <span className="w-8 h-8 rounded-full bg-[#0B1B3B] dark:bg-[#0D9488] text-white text-xs font-semibold flex items-center justify-center ring-2 ring-[#CCFBF1] dark:ring-[#0D9488]/30 shrink-0">
                {initials}
              </span>
            )}
            <div className="hidden sm:block">
              <p className="text-[13px] font-semibold text-[#0B1B3B] dark:text-white">
                {adminUser?.fullName || (isEmployee ? 'Rohan Kulkarni' : 'Priya Nair')}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {adminUser?.jobTitle || (isEmployee ? 'Employee' : 'HR Admin')}
              </p>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 hidden sm:block transition-transform duration-150 ${
                profileOpen ? 'rotate-180 text-[#0D9488] dark:text-[#2DD4BF]' : ''
              }`}
            />
          </button>

          {profileOpen && (
            <div
              role="menu"
              aria-label="User profile menu"
              className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200/90 dark:border-slate-700/80 shadow-xl overflow-hidden z-40 animate-fade-up"
            >
              <div className="px-4 py-3 bg-gradient-to-r from-[#F0FDFA] to-[#EFF6FF] dark:from-[#081529] dark:to-[#0A1F2E] border-b border-slate-100 dark:border-slate-800">
                <p className="text-sm font-semibold text-[#0B1B3B] dark:text-white truncate">
                  {adminUser?.fullName || (isEmployee ? 'Rohan Kulkarni' : 'Priya Nair')}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {adminUser?.email || adminUser?.jobTitle || (isEmployee ? 'Employee' : 'HR Admin')}
                </p>
              </div>

              <div className="p-1.5 space-y-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenProfileSettings?.();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-slate-700 dark:text-slate-200 hover:bg-[#F0FDFA] dark:hover:bg-[#0D9488]/15 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer text-left"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#F0FDFA] dark:bg-[#0D9488]/15 text-[#0D9488] dark:text-[#2DD4BF] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </span>
                  <span>Profile</span>
                </button>

                {adminUser?.avatarUrl && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      onViewPhoto?.();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-500/15 hover:text-sky-700 dark:hover:text-sky-300 transition-colors cursor-pointer text-left"
                  >
                    <span className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                      <Camera className="w-4 h-4" />
                    </span>
                    <span>View Photo</span>
                  </button>
                )}

                <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout?.();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 transition-colors cursor-pointer text-left"
                >
                  <span className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                    <LogOut className="w-4 h-4" />
                  </span>
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
