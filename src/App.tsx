import React, { useState, useEffect } from 'react';
import { Navbar } from './components/navigation/Navbar';
import { MobileBottomNav } from './components/navigation/MobileBottomNav';
import { LandingPage } from './components/landing/LandingPage';
import { DashboardPage } from './components/dashboard/DashboardPage';
import { ChallengeDayPage } from './components/challenge/ChallengeDayPage';
import { ProfilePage } from './components/profile/ProfilePage';
import { EditProfilePage } from './components/profile/edit/EditProfilePage';
import { SignInPage } from './components/pages/SignInPage';
import { AboutPage } from './components/pages/AboutPage';
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import { ChallengeOverviewPage } from './components/pages/ChallengeOverviewPage';
import { TodayPage } from './components/pages/TodayPage';
import { ProgressPage } from './components/pages/ProgressPage';
import { BuildsPage } from './components/pages/BuildsPage';
import { AchievementsPage } from './components/pages/AchievementsPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { HelpPage } from './components/pages/HelpPage';
import { FaqPage } from './components/pages/FaqPage';
import { ContactPage } from './components/pages/ContactPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { getAuthState } from './lib/authStorage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [authState, setAuthState] = useState(() => getAuthState());

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    const handleAuthUpdate = () => {
      setAuthState(getAuthState());
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('abtalks-auth-updated', handleAuthUpdate);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('abtalks-auth-updated', handleAuthUpdate);
    };
  }, []);

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isProtectedStudentRoute = (path: string) => {
    return (
      ['/dashboard', '/today', '/progress', '/builds', '/achievements', '/settings', '/profile', '/profile/edit'].includes(path) ||
      path.startsWith('/day/') ||
      path.startsWith('/profile')
    );
  };

  // Render active view based on current path
  const renderCurrentView = () => {
    // Protected Student Routes Guard
    if (!authState.isAuthenticated && isProtectedStudentRoute(currentPath)) {
      return <SignInPage onNavigate={navigate} />;
    }

    if (currentPath === '/') {
      return <LandingPage onNavigate={navigate} />;
    }
    if (currentPath === '/signin') {
      return <SignInPage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/how-it-works') {
      return <HowItWorksPage onNavigate={navigate} />;
    }
    if (currentPath === '/challenge') {
      return <ChallengeOverviewPage onNavigate={navigate} />;
    }
    if (currentPath === '/dashboard') {
      return <DashboardPage onNavigate={navigate} />;
    }
    if (currentPath === '/today') {
      return <TodayPage onNavigate={navigate} />;
    }
    if (currentPath === '/progress') {
      return <ProgressPage onNavigate={navigate} />;
    }
    if (currentPath === '/builds') {
      return <BuildsPage onNavigate={navigate} />;
    }
    if (currentPath === '/achievements') {
      return <AchievementsPage onNavigate={navigate} />;
    }
    if (currentPath === '/settings') {
      return <SettingsPage onNavigate={navigate} />;
    }
    if (currentPath === '/profile') {
      return <ProfilePage onNavigate={navigate} />;
    }
    if (currentPath === '/profile/edit') {
      return <EditProfilePage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/profile/')) {
      return <ProfilePage onNavigate={navigate} />;
    }
    if (currentPath === '/help') {
      return <HelpPage onNavigate={navigate} />;
    }
    if (currentPath === '/faq') {
      return <FaqPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/day/')) {
      const dayStr = currentPath.replace('/day/', '');
      const dayNum = parseInt(dayStr, 10);
      if (isNaN(dayNum) || dayNum < 1 || dayNum > 60) {
        return (
          <NotFoundPage
            onNavigate={navigate}
            message={`Day "${dayStr}" is invalid. The ABTalks challenge spans Day 1 to Day 60.`}
          />
        );
      }
      return <ChallengeDayPage dayNumber={dayNum} onNavigate={navigate} />;
    }

    // 404 Not Found for any unknown route
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex flex-col font-sans text-[#111827] selection:bg-[#2563EB]/10 selection:text-[#2563EB]">
      {/* Top Navbar */}
      <Navbar currentPath={currentPath} onNavigate={navigate} streakCount={11} />

      {/* Main Screen Content */}
      <main className="flex-1">
        {renderCurrentView()}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav currentPath={currentPath} onNavigate={navigate} />
    </div>
  );
}
