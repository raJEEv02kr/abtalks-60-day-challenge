import React, { useState, useEffect } from 'react';
import { ProfileHeader } from './ProfileHeader';
import { ProfileOverview } from './ProfileOverview';
import { ProfileProgressMap } from './ProfileProgressMap';
import { ProfileSkills } from './ProfileSkills';
import { ProfileEducation } from './ProfileEducation';
import { ProfileLinks } from './ProfileLinks';
import { ProfileCompletion } from './ProfileCompletion';
import { BuildHistoryFeed } from './BuildHistoryFeed';
import { ProfileAchievements } from './ProfileAchievements';
import { ProfileStateSwitcher, ProfileViewMode } from './ProfileStateSwitcher';
import { Footer } from '../footer/Footer';
import { AlertCircle, ArrowRight, LogOut, Shield, User } from 'lucide-react';
import {
  MOCK_STUDENT_DASHBOARD,
  MOCK_STUDENT_DASHBOARD_MISSED,
  MOCK_STUDENT_DASHBOARD_EMPTY,
} from '../../data/mockData';
import { getStudentProfile } from '../../lib/studentStorage';
import { logoutStudent } from '../../lib/authStorage';
import { LogoutModal } from '../auth/LogoutModal';
import { StudentProfile } from '../../types';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';

interface ProfilePageProps {
  onNavigate: (path: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const [viewMode, setViewMode] = useState<ProfileViewMode>('active');
  const [storedStudent, setStoredStudent] = useState<StudentProfile>(() => getStudentProfile());
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  // Listen for real-time profile updates from storage
  useEffect(() => {
    const handleStorageUpdate = () => {
      setStoredStudent(getStudentProfile());
    };
    window.addEventListener('student-profile-updated', handleStorageUpdate);
    return () => {
      window.removeEventListener('student-profile-updated', handleStorageUpdate);
    };
  }, []);

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    logoutStudent();
    onNavigate('/');
  };

  // Select dataset according to current view mode demo switcher
  const baseDashboardData =
    viewMode === 'active'
      ? MOCK_STUDENT_DASHBOARD
      : viewMode === 'missed'
      ? MOCK_STUDENT_DASHBOARD_MISSED
      : MOCK_STUDENT_DASHBOARD_EMPTY;

  // Use stored student profile for active mode, or view mode defaults for demo
  const activeStudentProfile = viewMode === 'active' ? storedStudent : baseDashboardData.student;

  const totalBuildsCount = Object.values(baseDashboardData.submissions).filter(
    (s) => s.status === 'completed'
  ).length;

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-20 -left-20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 relative z-10">
        
        {/* Interactive State Demo Switcher */}
        <ProfileStateSwitcher currentMode={viewMode} onModeChange={setViewMode} />

        {/* Missed Day Constructive Alert Banner */}
        {viewMode === 'missed' && (
          <div className="bg-[#FFFBEB] border border-[#FCD34D] rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/20 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-[#92400E]">
                  You missed a day. Keep going!
                </h3>
                <p className="text-xs text-[#B45309] leading-relaxed max-w-xl">
                  Consistency is a practice, not perfection. Your previous 10-day streak is recorded in your profile. Restart your streak today with Day 12 mission!
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/day/12')}
              className="px-5 py-2.5 bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold rounded-xl transition-colors shrink-0 shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Restart Streak Today (Day 12)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Profile Completeness Status Widget */}
        <ProfileCompletion student={activeStudentProfile} onNavigate={onNavigate} />

        {/* Profile Header (Banner, Avatar, Identity, Edit & Share Actions) */}
        <ProfileHeader
          student={activeStudentProfile}
          streak={baseDashboardData.streak}
          standing={baseDashboardData.standing}
          todayDayNumber={baseDashboardData.todayDayNumber}
          onNavigate={onNavigate}
        />

        {/* Profile Quick Metrics Overview */}
        <ProfileOverview
          streak={baseDashboardData.streak}
          standing={baseDashboardData.standing}
          achievements={baseDashboardData.achievements}
          totalBuilds={totalBuildsCount}
        />

        {/* 60-Day Progress Journey Map & Visual Grid */}
        <ProfileProgressMap
          submissions={baseDashboardData.submissions}
          streak={baseDashboardData.streak}
          todayDayNumber={baseDashboardData.todayDayNumber}
          onNavigate={onNavigate}
        />

        {/* Two-Column Layout for Developer Identity Context */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skills & Engineering Focus */}
          <ProfileSkills
            skills={activeStudentProfile.skills || []}
            interests={activeStudentProfile.interests || []}
            onNavigate={onNavigate}
          />

          {/* Developer Social Links & Academic Context */}
          <div className="space-y-8">
            <ProfileLinks
              githubUsername={activeStudentProfile.githubUsername}
              linkedinProfile={activeStudentProfile.linkedinProfile}
              portfolioUrl={activeStudentProfile.portfolioUrl}
              onNavigate={onNavigate}
            />

            <ProfileEducation
              education={activeStudentProfile.education}
              collegeName={activeStudentProfile.collegeName}
              graduationYear={activeStudentProfile.graduationYear}
              onNavigate={onNavigate}
            />
          </div>
        </div>

        {/* Build History & Proof of Work Feed */}
        <BuildHistoryFeed
          submissions={baseDashboardData.submissions}
          onNavigate={onNavigate}
          limit={3}
        />

        {/* Milestones & Achievements */}
        <ProfileAchievements
          achievements={baseDashboardData.achievements}
          onNavigate={onNavigate}
          limit={3}
        />

        {/* Account & Session Section */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAFAF8] border border-[#E5E7EB] text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">
                <Shield className="w-3 h-3 text-[#2563EB]" />
                Account Management
              </div>
              <h3 className="text-base font-bold text-[#111827]">
                Authenticated Student Session
              </h3>
              <p className="text-xs text-[#6B7280]">
                Logged in as <strong className="text-[#111827]">{activeStudentProfile.name}</strong> (@{activeStudentProfile.username || 'aarav'}).
              </p>
            </div>

            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className="px-4 py-2.5 bg-white border border-[#E5E7EB] hover:bg-[#FEF2F2] hover:border-[#FEE2E2] text-[#DC2626] text-xs font-bold rounded-xl transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4 text-[#DC2626]" />
              <span>Log Out</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between text-[11px] text-[#6B7280]">
            <span>Your challenge progress and profile remain intact upon sign in.</span>
            <span className="font-mono text-[#9CA3AF]">Session ID: abtalks-active-session</span>
          </div>
        </div>

      </div>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />

      {/* Website Footer */}
      <div className="mt-16">
        <Footer onNavigate={onNavigate} showCTA={false} />
      </div>
    </PageTransition>
  );
};
