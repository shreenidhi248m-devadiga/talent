import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, LayoutDashboard } from 'lucide-react';
import { Logo } from './Logo';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'about', label: 'About', href: '#about' },
];

export function Navbar({
  darkMode,
  onToggleDarkMode,
  onOpenAuth,
  onOpenContact,
  onGoToDashboard,
  isAuthenticated = false,
  contactOpen = false,
  authMode = null,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      setScrolled(window.scrollY > 12);

      if (Date.now() < clickLockUntilRef.current) return;

      const probeY = window.scrollY + 140;
      let current = 'home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probeY) {
          current = link.id;
        }
      }

      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  const handleNavClick = (id) => {
    clickLockUntilRef.current = Date.now() + 700;
    setActiveSection(id);
    setMobileOpen(false);
  };

  const getDesktopLinkClass = (isActive) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
      isActive
        ? 'bg-[#F0FDFA] text-[#0F766E] ring-1 ring-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:ring-[#0D9488]/40'
        : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
    }`;

  const getMobileLinkClass = (isActive) =>
    `block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#F0FDFA] text-[#0F766E] ring-1 ring-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:ring-[#0D9488]/40'
        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70 hover:text-[#0B1B3B] dark:hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 dark:bg-[#060E1F]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)]'
          : 'bg-white/90 dark:bg-[#060E1F]/90 backdrop-blur-sm border-b border-slate-100 dark:border-slate-800/70'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-lg"
            aria-label="TalentMetric Home"
          >
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive = !contactOpen && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={getDesktopLinkClass(isActive)}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onOpenContact}
              aria-pressed={contactOpen}
              className={getDesktopLinkClass(contactOpen)}
            >
              Contact
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1528] text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-teal-400 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {isAuthenticated && onGoToDashboard && (
              <button
                type="button"
                onClick={onGoToDashboard}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 hover:bg-[#CCFBF1]/60 dark:hover:bg-[#0D9488]/25 rounded-lg transition-colors cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              aria-pressed={authMode === 'login'}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                authMode === 'login'
                  ? 'bg-[#F0FDFA] text-[#0F766E] ring-1 ring-[#99F6E4] dark:bg-[#0D9488]/20 dark:text-[#2DD4BF] dark:ring-[#0D9488]/40'
                  : 'text-[#0B1B3B] dark:text-slate-200 hover:text-[#0D9488] dark:hover:text-teal-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0B1B3B] hover:bg-[#132852] dark:bg-[#0D9488] dark:hover:bg-[#0F766E] rounded-lg shadow-xs transition-all duration-150 cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Actions: Dark Mode + Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-teal-400 transition-colors"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#0B1B3B] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1528] px-4 pt-3 pb-5 space-y-1 shadow-lg">
          {NAV_LINKS.map((item) => {
            const isActive = !contactOpen && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={getMobileLinkClass(isActive)}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            aria-pressed={contactOpen}
            className={getMobileLinkClass(contactOpen)}
          >
            Contact
          </button>
          <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            {isAuthenticated && onGoToDashboard && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGoToDashboard();
                }}
                className="w-full py-2.5 text-sm font-medium inline-flex items-center justify-center gap-2 text-[#0F766E] dark:text-[#2DD4BF] bg-[#F0FDFA] dark:bg-[#0D9488]/15 border border-[#CCFBF1] dark:border-[#0D9488]/30 rounded-lg"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
              className="w-full py-2.5 text-sm font-medium text-[#0B1B3B] dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signup');
              }}
              className="w-full py-2.5 text-sm font-medium text-white bg-[#0B1B3B] dark:bg-[#0D9488] rounded-lg hover:bg-[#132852] dark:hover:bg-[#0F766E]"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
