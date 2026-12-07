import React, { useState, useEffect } from 'react';
import {
  Sidebar,
  ADMIN_SIDEBAR_ITEMS,
  EMPLOYEE_SIDEBAR_ITEMS,
} from './components/dashboard/Sidebar';
import { TopBar } from './components/dashboard/TopBar';
import { KpiCards } from './components/dashboard/KpiCards';
import { AnalyticsCharts } from './components/dashboard/AnalyticsCharts';
import {
  DepartmentPerformanceTable,
  AiInsightsPanel,
  TrainingRecommendationsGrid,
  RecentActivitiesFeed,
} from './components/dashboard/OverviewPanels';
import {
  TrainingDetailModal,
  EmployeeManagementView,
  ReportsView,
  SettingsView,
  ProfilePhotoModal,
} from './components/dashboard/DashboardSections';
import {
  EmployeeKpiCards,
  EmployeeAnalyticsCharts,
  EmployeeSkillsTable,
  EmployeeSkillImprovementPanel,
  EmployeeInsightsPanel,
  EmployeeTrainingGrid,
  EmployeeRecentActivities,
} from './components/dashboard/EmployeeDashboardView';
import { LoginScreen } from './components/dashboard/LoginScreen';
import { WorkforceAiAssistant } from './components/dashboard/WorkforceAiAssistant';
import {
  ComplaintModal,
  AdminComplaintsView,
  EmployeeComplaintsView,
} from './components/dashboard/ComplaintsSection';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { DashboardPreview } from './components/DashboardPreview';
import { Benefits } from './components/Benefits';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ContactModal, LegalModal } from './components/Modals';
import { LandingAiAssistant } from './components/LandingAiAssistant';
import {
  NOTIFICATIONS,
  EMPLOYEE_NOTIFICATIONS,
  EMPLOYEE_PORTAL_DATA,
} from './data/dashboardData';

const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-201',
    subject: 'Staging Cluster Access Delays',
    category: 'IT & Tools Support',
    priority: 'Medium',
    status: 'Open',
    description:
      'CI/CD runner permissions for the new Kubernetes staging namespace have been pending approval for 4 days.',
    employeeName: 'Rohan Kulkarni',
    employeeId: 'EMP-1088',
    department: 'IT',
    submittedByEmail: 'rohan.k@northstar.io',
    createdAt: '2h ago',
    adminNote: '',
  },
  {
    id: 'CMP-200',
    subject: 'Q4 Territory Quota Calibration Clarification',
    category: 'Compensation & Benefits',
    priority: 'High',
    status: 'Open',
    description:
      'Requesting HR and Sales Ops review of enterprise account reassignment impact on Q4 attainment targets.',
    employeeName: 'Vikram Sharma',
    employeeId: 'EMP-1156',
    department: 'Sales',
    submittedByEmail: 'vikram.s@northstar.io',
    createdAt: 'Yesterday',
    adminNote: '',
  },
];

const DEFAULT_ADMIN_USER = {
  role: 'admin',
  fullName: 'Priya Nair',
  email: 'priya.nair@northstar.io',
  jobTitle: 'HR Admin',
  department: 'HR',
  employeeId: 'EMP-1042',
  phone: '+91 98450 12345',
  location: 'Bengaluru, India',
  bio: '',
  avatarUrl: '',
};

function loadSavedProfile(role) {
  try {
    const saved = localStorage.getItem(`talentmetric-profile-${role}`);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' | 'auth' | 'landing'
  const [authInitialMode, setAuthInitialMode] = useState('login'); // 'login' | 'register'
  const [contactOpen, setContactOpen] = useState(false);
  const [legalType, setLegalType] = useState(null); // 'privacy' | 'terms' | null
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [complaints, setComplaints] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-complaints');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return INITIAL_COMPLAINTS;
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = loadSavedProfile('admin');
    return saved ? { ...DEFAULT_ADMIN_USER, ...saved, role: 'admin' } : DEFAULT_ADMIN_USER;
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTraining, setSelectedTraining] = useState(null);
  const [approvedTrainingIds, setApprovedTrainingIds] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-approved-trainings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });
  const [adminNotifications, setAdminNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-admin-notifications');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return NOTIFICATIONS;
  });
  const [employeeNotifications, setEmployeeNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-employee-notifications');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return EMPLOYEE_NOTIFICATIONS;
  });
  const [readNotificationIds, setReadNotificationIds] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-read-notifications');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });
  const [employeeSkills, setEmployeeSkills] = useState(() => {
    try {
      const saved = localStorage.getItem('talentmetric-employee-skills');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return EMPLOYEE_PORTAL_DATA.skillsBreakdown;
  });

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

  useEffect(() => {
    try {
      localStorage.setItem('talentmetric-complaints', JSON.stringify(complaints));
    } catch {
      // Ignore storage access errors
    }
  }, [complaints]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'talentmetric-approved-trainings',
        JSON.stringify(approvedTrainingIds)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [approvedTrainingIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'talentmetric-admin-notifications',
        JSON.stringify(adminNotifications)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [adminNotifications]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'talentmetric-employee-notifications',
        JSON.stringify(employeeNotifications)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [employeeNotifications]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'talentmetric-read-notifications',
        JSON.stringify(readNotificationIds)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [readNotificationIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'talentmetric-employee-skills',
        JSON.stringify(employeeSkills)
      );
    } catch {
      // Ignore storage access errors
    }
  }, [employeeSkills]);

  const handleAddEmployeeSkill = (newSkill) => {
    setEmployeeSkills((prev) => {
      const exists = prev.some(
        (s) => s.skill.toLowerCase() === newSkill.skill.toLowerCase()
      );
      if (exists) {
        return prev.map((s) =>
          s.skill.toLowerCase() === newSkill.skill.toLowerCase() ? newSkill : s
        );
      }
      return [...prev, newSkill];
    });
  };

  const handleRemoveEmployeeSkill = (skillName) => {
    setEmployeeSkills((prev) => prev.filter((s) => s.skill !== skillName));
  };

  const handleUpdateEmployeeSkill = (originalSkillName, updatedSkill) => {
    setEmployeeSkills((prev) =>
      prev.map((s) => (s.skill === originalSkillName ? updatedSkill : s))
    );
  };

  const handleApproveTraining = (trainingId) => {
    if (!trainingId) return;
    setApprovedTrainingIds((prev) =>
      prev.includes(trainingId) ? prev : [...prev, trainingId]
    );
  };

  const handleCreateComplaint = (payload) => {
    const maxNum = complaints.reduce(
      (max, c) => Math.max(max, parseInt(String(c.id).replace('CMP-', ''), 10) || 200),
      200
    );
    const newComplaint = {
      id: `CMP-${maxNum + 1}`,
      subject: payload.subject,
      category: payload.category,
      priority: payload.priority,
      status: 'Open',
      description: payload.description,
      employeeName: payload.employeeName,
      employeeId: payload.employeeId,
      department: payload.department,
      submittedByEmail: currentUser?.email || '',
      createdAt: 'Just now',
      adminNote: '',
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    setAdminNotifications((prev) => [
      {
        id: `adm-cmp-${newComplaint.id}-${Date.now()}`,
        title: `New complaint (${newComplaint.id})`,
        desc: `${newComplaint.employeeName} (${newComplaint.department}) submitted "${newComplaint.subject}".`,
        time: 'Just now',
      },
      ...prev,
    ]);
    return newComplaint;
  };

  const handleUpdateComplaintStatus = (id, status, adminNote) => {
    const target = complaints.find((item) => item.id === id);
    const previousStatus = target?.status;

    setComplaints((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status, adminNote: adminNote ?? item.adminNote } : item
      )
    );

    if (
      target &&
      (status === 'Approved' || status === 'Resolved') &&
      status !== previousStatus
    ) {
      const noteText = (adminNote ?? target.adminNote)?.trim();
      setEmployeeNotifications((prev) => [
        {
          id: `emp-cmp-${id}-${Date.now()}`,
          title: `Complaint ${status} (${id})`,
          desc: `Your complaint "${target.subject}" was ${status.toLowerCase()} by HR Admin.${
            noteText ? ` Note: ${noteText}` : ''
          }`,
          time: 'Just now',
          targetEmail: target.submittedByEmail || '',
        },
        ...prev,
      ]);
    }
  };

  const handleMarkNotificationRead = (notifId) => {
    setReadNotificationIds((prev) =>
      prev.includes(notifId) ? prev : [...prev, notifId]
    );
  };

  const handleMarkAllNotificationsRead = (ids) => {
    setReadNotificationIds((prev) => Array.from(new Set([...prev, ...ids])));
  };

  const handleUpdateUser = (updatedFields) => {
    setCurrentUser((prev) => {
      const next = { ...prev, ...updatedFields };
      const roleKey = next.role === 'employee' ? 'employee' : 'admin';
      try {
        localStorage.setItem(`talentmetric-profile-${roleKey}`, JSON.stringify(next));
      } catch {
        // Ignore storage access errors
      }
      return next;
    });
  };

  const openComplaintsCount = complaints.filter(
    (c) => c.status === 'Open' || c.status === 'In Review'
  ).length;

  const handleGoHome = () => {
    setMobileSidebarOpen(false);
    setActiveView('landing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenAuth = (mode) => {
    setAuthInitialMode(mode === 'signup' || mode === 'register' ? 'register' : 'login');
    setActiveView('auth');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (activeView === 'landing') {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#060E1F] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
        <Navbar
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          onOpenAuth={handleOpenAuth}
          onOpenContact={() => setContactOpen(true)}
          onGoToDashboard={() => setActiveView('dashboard')}
          isAuthenticated={isAuthenticated}
          contactOpen={contactOpen}
        />

        <main className="flex-1">
          <Hero onOpenAuth={handleOpenAuth} />
          <Features />
          <HowItWorks />
          <DashboardPreview />
          <Benefits onOpenContact={() => setContactOpen(true)} />
          <FinalCTA
            onOpenAuth={handleOpenAuth}
            onOpenContact={() => setContactOpen(true)}
          />
        </main>

        <Footer
          onOpenContact={() => setContactOpen(true)}
          onOpenLegal={(type) => setLegalType(type)}
          onOpenAuth={handleOpenAuth}
        />

        {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}

        {legalType && <LegalModal type={legalType} onClose={() => setLegalType(null)} />}

        <LandingAiAssistant />
      </div>
    );
  }

  if (activeView === 'auth' || !isAuthenticated) {
    return (
      <LoginScreen
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onGoHome={handleGoHome}
        initialMode={authInitialMode}
        onLogin={(user) => {
          const roleKey = user?.role === 'employee' ? 'employee' : 'admin';
          const saved = loadSavedProfile(roleKey);
          setCurrentUser(saved ? { ...user, ...saved, role: roleKey } : user);
          setActiveTab('dashboard');
          setSearchQuery('');
          setIsAuthenticated(true);
          setActiveView('dashboard');
        }}
      />
    );
  }

  const isEmployee = currentUser?.role === 'employee';
  const sidebarItems = isEmployee ? EMPLOYEE_SIDEBAR_ITEMS : ADMIN_SIDEBAR_ITEMS;

  const activeNotifications = isEmployee
    ? employeeNotifications.filter(
        (n) => !n.targetEmail || n.targetEmail === currentUser?.email
      )
    : adminNotifications;

  const pageTitle =
    activeTab === 'dashboard'
      ? isEmployee
        ? 'My Dashboard'
        : 'Dashboard Overview'
      : sidebarItems.find((item) => item.id === activeTab)?.label || 'Dashboard Overview';

  const renderEmployeeContent = () => {
    switch (activeTab) {
      case 'performance':
        return (
          <div className="space-y-6">
            <EmployeeKpiCards />
            <EmployeeAnalyticsCharts darkMode={darkMode} skills={employeeSkills} />
          </div>
        );
      case 'skill-gaps':
        return (
          <div className="space-y-6">
            <EmployeeSkillsTable
              searchQuery={searchQuery}
              skills={employeeSkills}
              onAddSkill={handleAddEmployeeSkill}
              onUpdateSkill={handleUpdateEmployeeSkill}
              onRemoveSkill={handleRemoveEmployeeSkill}
            />
            <EmployeeSkillImprovementPanel
              skills={employeeSkills}
              onUpdateSkill={handleUpdateEmployeeSkill}
            />
          </div>
        );
      case 'ai-insights':
        return (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-7">
              <EmployeeInsightsPanel />
            </div>
            <div className="xl:col-span-5">
              <EmployeeRecentActivities />
            </div>
          </div>
        );
      case 'training':
        return (
          <EmployeeTrainingGrid
            searchQuery={searchQuery}
            approvedIds={approvedTrainingIds}
            onSelectTraining={(rec) => setSelectedTraining(rec)}
          />
        );
      case 'complaints':
        return (
          <EmployeeComplaintsView
            complaints={complaints}
            currentUser={currentUser}
            onOpenComplaintModal={() => setComplaintModalOpen(true)}
          />
        );
      case 'settings':
        return (
          <SettingsView
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((prev) => !prev)}
            adminUser={currentUser}
            onUpdateUser={handleUpdateUser}
            onViewPhoto={() => setPhotoModalOpen(true)}
          />
        );
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            <EmployeeKpiCards />
            <EmployeeAnalyticsCharts darkMode={darkMode} skills={employeeSkills} />
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7">
                <EmployeeSkillsTable
                  searchQuery={searchQuery}
                  skills={employeeSkills}
                  onAddSkill={handleAddEmployeeSkill}
                  onUpdateSkill={handleUpdateEmployeeSkill}
                  onRemoveSkill={handleRemoveEmployeeSkill}
                />
              </div>
              <div className="xl:col-span-5">
                <EmployeeInsightsPanel />
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7">
                <EmployeeTrainingGrid
                  searchQuery={searchQuery}
                  approvedIds={approvedTrainingIds}
                  onSelectTraining={(rec) => setSelectedTraining(rec)}
                />
              </div>
              <div className="xl:col-span-5">
                <EmployeeRecentActivities />
              </div>
            </div>
          </div>
        );
    }
  };

  const renderAdminContent = () => {
    switch (activeTab) {
      case 'employees':
        return <EmployeeManagementView searchQuery={searchQuery} />;
      case 'performance':
        return (
          <div className="space-y-6">
            <KpiCards />
            <AnalyticsCharts darkMode={darkMode} />
            <DepartmentPerformanceTable searchQuery={searchQuery} />
          </div>
        );
      case 'skill-gaps':
        return (
          <div className="space-y-6">
            <DepartmentPerformanceTable searchQuery={searchQuery} />
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-5">
                <AiInsightsPanel />
              </div>
              <div className="xl:col-span-7">
                <TrainingRecommendationsGrid
                  searchQuery={searchQuery}
                  approvedIds={approvedTrainingIds}
                  onSelectTraining={(rec) => setSelectedTraining(rec)}
                />
              </div>
            </div>
          </div>
        );
      case 'ai-insights':
        return (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-7">
              <AiInsightsPanel />
            </div>
            <div className="xl:col-span-5">
              <RecentActivitiesFeed />
            </div>
          </div>
        );
      case 'training':
        return (
          <TrainingRecommendationsGrid
            searchQuery={searchQuery}
            approvedIds={approvedTrainingIds}
            onSelectTraining={(rec) => setSelectedTraining(rec)}
          />
        );
      case 'complaints':
        return (
          <AdminComplaintsView
            complaints={complaints}
            searchQuery={searchQuery}
            onUpdateStatus={handleUpdateComplaintStatus}
          />
        );
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return (
          <SettingsView
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((prev) => !prev)}
            adminUser={currentUser}
            onUpdateUser={handleUpdateUser}
            onViewPhoto={() => setPhotoModalOpen(true)}
          />
        );
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            <KpiCards />
            <section aria-label="Workforce Analytics">
              <AnalyticsCharts darkMode={darkMode} />
            </section>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7">
                <DepartmentPerformanceTable searchQuery={searchQuery} />
              </div>
              <div className="xl:col-span-5">
                <AiInsightsPanel />
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7">
                <TrainingRecommendationsGrid
                  searchQuery={searchQuery}
                  approvedIds={approvedTrainingIds}
                  onSelectTraining={(rec) => setSelectedTraining(rec)}
                />
              </div>
              <div className="xl:col-span-5">
                <RecentActivitiesFeed />
              </div>
            </div>
          </div>
        );
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthInitialMode('login');
    setActiveView('auth');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060E1F] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
      <Sidebar
        role={currentUser.role}
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        onGoHome={handleGoHome}
        openComplaintsCount={openComplaintsCount}
        onLogout={handleLogout}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <TopBar
          pageTitle={pageTitle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenComplaint={() => setComplaintModalOpen(true)}
          onOpenProfileSettings={() => {
            setActiveTab('settings');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onViewPhoto={() => setPhotoModalOpen(true)}
          onLogout={handleLogout}
          notifications={activeNotifications}
          readNotificationIds={readNotificationIds}
          onMarkNotificationRead={handleMarkNotificationRead}
          onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
          adminUser={currentUser}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0B1B3B] dark:text-white leading-tight">
                {pageTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {isEmployee
                  ? 'Personal performance, skill readiness, and recommended learning.'
                  : 'AI workforce performance, skill gaps, and training intelligence.'}
              </p>
            </div>
          </div>

          {isEmployee ? renderEmployeeContent() : renderAdminContent()}
        </main>
      </div>

      <TrainingDetailModal
        training={selectedTraining}
        isApproved={Boolean(
          selectedTraining && approvedTrainingIds.includes(selectedTraining.id)
        )}
        onApprove={handleApproveTraining}
        onClose={() => setSelectedTraining(null)}
      />

      <ProfilePhotoModal
        open={photoModalOpen}
        photoUrl={currentUser?.avatarUrl}
        name={currentUser?.fullName}
        onClose={() => setPhotoModalOpen(false)}
      />

      {isEmployee && (
        <ComplaintModal
          open={complaintModalOpen}
          onClose={() => setComplaintModalOpen(false)}
          currentUser={currentUser}
          onSubmitComplaint={handleCreateComplaint}
        />
      )}

      <WorkforceAiAssistant currentUser={currentUser} />
    </div>
  );
}
