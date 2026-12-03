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
} from './components/dashboard/DashboardSections';
import {
  EmployeeKpiCards,
  EmployeeAnalyticsCharts,
  EmployeeSkillsTable,
  EmployeeInsightsPanel,
  EmployeeTrainingGrid,
  EmployeeRecentActivities,
} from './components/dashboard/EmployeeDashboardView';
import { LoginScreen } from './components/dashboard/LoginScreen';
import { WorkforceAiAssistant } from './components/dashboard/WorkforceAiAssistant';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [currentUser, setCurrentUser] = useState({
    role: 'admin',
    fullName: 'Priya Nair',
    email: 'priya.nair@northstar.io',
    jobTitle: 'HR Admin',
    department: 'HR',
    employeeId: 'EMP-1042',
  });
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTraining, setSelectedTraining] = useState(null);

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

  if (!isAuthenticated) {
    return (
      <LoginScreen
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onLogin={(user) => {
          setCurrentUser(user);
          setActiveTab('dashboard');
          setSearchQuery('');
          setIsAuthenticated(true);
        }}
      />
    );
  }

  const isEmployee = currentUser?.role === 'employee';
  const sidebarItems = isEmployee ? EMPLOYEE_SIDEBAR_ITEMS : ADMIN_SIDEBAR_ITEMS;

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
            <EmployeeAnalyticsCharts darkMode={darkMode} />
          </div>
        );
      case 'skill-gaps':
        return (
          <div className="space-y-6">
            <EmployeeSkillsTable searchQuery={searchQuery} />
            <EmployeeInsightsPanel />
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
            onSelectTraining={(rec) => setSelectedTraining(rec)}
          />
        );
      case 'settings':
        return (
          <SettingsView
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode((prev) => !prev)}
            adminUser={currentUser}
          />
        );
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            <EmployeeKpiCards />
            <EmployeeAnalyticsCharts darkMode={darkMode} />
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7">
                <EmployeeSkillsTable searchQuery={searchQuery} />
              </div>
              <div className="xl:col-span-5">
                <EmployeeInsightsPanel />
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7">
                <EmployeeTrainingGrid
                  searchQuery={searchQuery}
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
            onSelectTraining={(rec) => setSelectedTraining(rec)}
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060E1F] text-[#0F172A] dark:text-slate-100 transition-colors duration-200">
      <Sidebar
        role={currentUser.role}
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        onLogout={() => setIsAuthenticated(false)}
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
        onClose={() => setSelectedTraining(null)}
      />

      <WorkforceAiAssistant currentUser={currentUser} />
    </div>
  );
}
