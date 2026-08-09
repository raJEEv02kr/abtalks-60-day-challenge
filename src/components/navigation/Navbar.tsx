import React, { useState, useEffect, useRef } from 'react';
import {
  Flame as FlameIcon,
  LayoutDashboard as DashboardIcon,
  Calendar as CalendarIcon,
  User as UserIcon,
  LogIn as LogInIcon,
  ArrowRight as ArrowRightIcon,
  LogOut as LogOutIcon,
  Settings as SettingsIcon,
  ChevronDown as ChevronDownIcon,
  Home as HomeIcon,
  UserCheck,
  Menu,
  X,
  Code2,
  Trophy,
  BarChart2,
} from 'lucide-react';
import { getStudentProfile } from '../../lib/studentStorage';
import { getAuthState, logoutStudent } from '../../lib/authStorage';
import { StudentProfile } from '../../types';
import { LogoutModal } from '../auth/LogoutModal';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  streakCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, streakCount = 11 }) => {
  const [authState, setAuthState] = useState(() => getAuthState());
  const [student, setStudent] = useState<StudentProfile>(() => getStudentProfile());
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleStorageUpdate = () => {
      setStudent(getStudentProfile());
    };
    const handleAuthUpdate = () => {
      setAuthState(getAuthState());
    };

    window.addEventListener('student-profile-updated', handleStorageUpdate);
    window.addEventListener('abtalks-auth-updated', handleAuthUpdate);
    return () => {
      window.removeEventListener('student-profile-updated', handleStorageUpdate);
      window.removeEventListener('abtalks-auth-updated', handleAuthUpdate);
    };
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (path: string) => {
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    onNavigate(path);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    logoutStudent();
    onNavigate('/');
  };

  const isAuthenticated = authState.isAuthenticated;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-2xs'
            : 'bg-[#FAFAF8] border-b border-[#E5E7EB]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-4 w-full box-border">
          
          {/* ==================== 1. LEFT REGION: BRAND LOGO ==================== */}
          <div className="flex items-center shrink-0">
            <button
              onClick={() => handleNavClick('/')}
              className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
              title="Go to ABTalks Homepage"
            >
              <div className="w-8 h-8 bg-[#2563EB] text-white rounded-lg font-extrabold flex items-center justify-center text-xs tracking-wider shadow-2xs group-hover:bg-[#1D4ED8] transition-colors shrink-0">
                AB
              </div>
              <div className="flex flex-col text-left shrink-0">
                <span className="font-extrabold text-base sm:text-lg text-[#111827] tracking-tight leading-none">
                  ABTalks
                </span>
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mt-0.5 leading-none">
                  {isAuthenticated ? 'Student Platform' : 'Student Coding'}
                </span>
              </div>
            </button>
          </div>

          {/* ==================== 2. CENTER REGION: DESKTOP PRIMARY NAVIGATION ==================== */}
          <nav className="hidden xl:flex items-center gap-1 xl:gap-1.5 mx-auto shrink min-w-0">
            {isAuthenticated ? (
              /* Authenticated Student Links */
              <>
                <button
                  onClick={() => handleNavClick('/')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/'
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <HomeIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Home</span>
                </button>

                <button
                  onClick={() => handleNavClick('/dashboard')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/dashboard'
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <DashboardIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => handleNavClick('/today')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/today' || currentPath.startsWith('/day/')
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <CalendarIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Today</span>
                </button>

                <button
                  onClick={() => handleNavClick('/progress')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/progress'
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <BarChart2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Progress</span>
                </button>

                <button
                  onClick={() => handleNavClick('/builds')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/builds'
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Builds</span>
                </button>

                <button
                  onClick={() => handleNavClick('/achievements')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/achievements'
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5 shrink-0" />
                  <span>Achievements</span>
                </button>

                <button
                  onClick={() => handleNavClick('/profile')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath.startsWith('/profile')
                      ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 font-bold shadow-2xs'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <UserIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Profile</span>
                </button>
              </>
            ) : (
              /* Public Links */
              <>
                <button
                  onClick={() => handleNavClick('/')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/'
                      ? 'text-[#2563EB] bg-[#EFF6FF] border border-[#2563EB]/10 font-bold'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => handleNavClick('/how-it-works')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/how-it-works'
                      ? 'text-[#2563EB] bg-[#EFF6FF] border border-[#2563EB]/10 font-bold'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  How It Works
                </button>
                <button
                  onClick={() => handleNavClick('/challenge')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/challenge'
                      ? 'text-[#2563EB] bg-[#EFF6FF] border border-[#2563EB]/10 font-bold'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  60-Day Curriculum
                </button>
                <button
                  onClick={() => handleNavClick('/about')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    currentPath === '/about'
                      ? 'text-[#2563EB] bg-[#EFF6FF] border border-[#2563EB]/10 font-bold'
                      : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8]'
                  }`}
                >
                  About
                </button>
              </>
            )}
          </nav>

          {/* ==================== 3. RIGHT REGION: STREAK + ACCOUNT CONTROLS ==================== */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {!isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick('/signin')}
                  className="px-3.5 py-1.5 text-xs font-bold text-[#111827] hover:bg-[#FAFAF8] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <LogInIcon className="w-3.5 h-3.5 text-[#6B7280]" />
                  <span>Sign In</span>
                </button>

                <button
                  onClick={() => handleNavClick('/signin')}
                  className="px-4 py-1.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-lg text-xs transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Start Challenge</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                {/* Streak Pill Control */}
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111827] text-white rounded-full text-xs font-bold shadow-2xs shrink-0 select-none"
                  title={`${streakCount} Days Active Streak`}
                >
                  <FlameIcon className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
                  <span className="whitespace-nowrap">{streakCount} Days</span>
                </div>

                {/* Profile Account Control & Floating Dropdown */}
                <div className="relative shrink-0" ref={menuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border border-[#E5E7EB] bg-white hover:bg-[#FAFAF8] hover:border-[#2563EB]/40 transition-all text-left cursor-pointer focus:outline-none shadow-2xs shrink-0 max-w-[200px] sm:max-w-[220px]"
                    aria-expanded={isUserMenuOpen}
                    aria-label="Student Account Menu"
                  >
                    <img
                      src={
                        student.avatarUrl ||
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
                      }
                      alt={student.name}
                      className="w-7 h-7 rounded-full object-cover border border-[#E5E7EB] shrink-0"
                    />
                    <div className="hidden sm:flex flex-col min-w-0 flex-1 overflow-hidden">
                      <span className="text-xs font-bold text-[#111827] leading-tight truncate">
                        {student.name}
                      </span>
                      <span className="text-[10px] font-medium text-[#6B7280] leading-none truncate">
                        @{student.username || 'aarav'}
                      </span>
                    </div>
                    <ChevronDownIcon
                      className={`w-3.5 h-3.5 text-[#6B7280] shrink-0 transition-transform duration-200 ${
                        isUserMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Account Floating Menu Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E5E7EB] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                      <div className="px-4 py-2.5 border-b border-[#E5E7EB] bg-[#FAFAF8]">
                        <p className="text-xs font-bold text-[#111827] truncate">{student.name}</p>
                        <p className="text-[10px] font-medium text-[#6B7280] truncate">
                          {student.email || 'aarav.sharma@iitb.ac.in'}
                        </p>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => handleNavClick('/profile')}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-[#374151] hover:bg-[#EFF6FF] hover:text-[#2563EB] flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <UserIcon className="w-3.5 h-3.5 text-[#6B7280]" />
                          <span>View Profile</span>
                        </button>

                        <button
                          onClick={() => handleNavClick('/profile/edit')}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-[#374151] hover:bg-[#EFF6FF] hover:text-[#2563EB] flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <UserCheck className="w-3.5 h-3.5 text-[#6B7280]" />
                          <span>Edit Profile</span>
                        </button>

                        <button
                          onClick={() => handleNavClick('/settings')}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-[#374151] hover:bg-[#EFF6FF] hover:text-[#2563EB] flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <SettingsIcon className="w-3.5 h-3.5 text-[#6B7280]" />
                          <span>Settings</span>
                        </button>
                      </div>

                      <div className="border-t border-[#E5E7EB] pt-1">
                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsLogoutModalOpen(true);
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-bold text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <LogOutIcon className="w-3.5 h-3.5 text-[#DC2626]" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile / Tablet Menu Toggle */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="xl:hidden p-2 rounded-lg border border-[#E5E7EB] text-[#4B5563] hover:text-[#111827] hover:bg-[#FAFAF8] transition-colors cursor-pointer shrink-0"
                  aria-label="Toggle navigation menu"
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ==================== MOBILE / TABLET NAV DRAWER ==================== */}
        {isMobileMenuOpen && (
          <div className="xl:hidden border-t border-[#E5E7EB] bg-white px-4 py-3 space-y-1 shadow-lg animate-in slide-in-from-top-2 duration-200">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => handleNavClick('/')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath === '/' ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-[#4B5563]'
                  }`}
                >
                  <HomeIcon className="w-4 h-4" />
                  <span>Home</span>
                </button>
                <button
                  onClick={() => handleNavClick('/dashboard')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath === '/dashboard' ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-[#4B5563]'
                  }`}
                >
                  <DashboardIcon className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => handleNavClick('/today')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath === '/today' || currentPath.startsWith('/day/')
                      ? 'bg-[#EFF6FF] text-[#2563EB] font-bold'
                      : 'text-[#4B5563]'
                  }`}
                >
                  <CalendarIcon className="w-4 h-4" />
                  <span>Today's Task</span>
                </button>
                <button
                  onClick={() => handleNavClick('/progress')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath === '/progress' ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-[#4B5563]'
                  }`}
                >
                  <BarChart2 className="w-4 h-4" />
                  <span>Progress</span>
                </button>
                <button
                  onClick={() => handleNavClick('/builds')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath === '/builds' ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-[#4B5563]'
                  }`}
                >
                  <Code2 className="w-4 h-4" />
                  <span>Builds</span>
                </button>
                <button
                  onClick={() => handleNavClick('/achievements')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath === '/achievements' ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-[#4B5563]'
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  <span>Achievements</span>
                </button>
                <button
                  onClick={() => handleNavClick('/profile')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 ${
                    currentPath.startsWith('/profile') ? 'bg-[#EFF6FF] text-[#2563EB] font-bold' : 'text-[#4B5563]'
                  }`}
                >
                  <UserIcon className="w-4 h-4" />
                  <span>Profile</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavClick('/')}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#4B5563]"
                >
                  Overview
                </button>
                <button
                  onClick={() => handleNavClick('/how-it-works')}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#4B5563]"
                >
                  How It Works
                </button>
                <button
                  onClick={() => handleNavClick('/challenge')}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-[#4B5563]"
                >
                  60-Day Curriculum
                </button>
              </>
            )}
          </div>
        )}
      </header>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
};
