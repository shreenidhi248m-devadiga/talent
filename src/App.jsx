import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { DashboardPreview } from './components/DashboardPreview';
import { Benefits } from './components/Benefits';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AuthModal, ContactModal, LegalModal } from './components/Modals';

export default function App() {
  const [authMode, setAuthMode] = useState(null); // 'login' | 'signup' | null
  const [contactOpen, setContactOpen] = useState(false);
  const [legalType, setLegalType] = useState(null); // 'privacy' | 'terms' | null
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-theme');
      if (saved) return saved === 'dark';
    } catch {
      // Ignore storage access errors
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('talentmetric-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#060E1F] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenAuth={(mode) => setAuthMode(mode)}
        onOpenContact={() => setContactOpen(true)}
        contactOpen={contactOpen}
        authMode={authMode}
      />

      <main className="flex-1">
        <Hero onOpenAuth={(mode) => setAuthMode(mode)} />
        <Features />
        <HowItWorks />
        <DashboardPreview />
        <Benefits onOpenContact={() => setContactOpen(true)} />
        <FinalCTA
          onOpenAuth={(mode) => setAuthMode(mode)}
          onOpenContact={() => setContactOpen(true)}
        />
      </main>

      <Footer
        onOpenContact={() => setContactOpen(true)}
        onOpenLegal={(type) => setLegalType(type)}
        onOpenAuth={(mode) => setAuthMode(mode)}
      />

      {authMode && (
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitchMode={(nextMode) => setAuthMode(nextMode)}
        />
      )}

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}

      {legalType && <LegalModal type={legalType} onClose={() => setLegalType(null)} />}
    </div>
  );
}
