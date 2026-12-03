import React, { useState } from 'react';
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar
        onOpenAuth={(mode) => setAuthMode(mode)}
        onOpenContact={() => setContactOpen(true)}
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
