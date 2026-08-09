import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, GitCommit, Linkedin, Bell, ShieldCheck, User, Save, ArrowRight, CheckCircle2, LogOut, Shield } from 'lucide-react';
import { getStudentProfile } from '../../lib/studentStorage';
import { logoutStudent } from '../../lib/authStorage';
import { LogoutModal } from '../auth/LogoutModal';

interface SettingsPageProps {
  onNavigate: (path: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate }) => {
  const [student] = useState(() => getStudentProfile());
  const [saved, setSaved] = useState(false);
  const [githubSync, setGithubSync] = useState(true);
  const [linkedinSync, setLinkedinSync] = useState(true);
  const [dailyReminders, setDailyReminders] = useState(true);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    logoutStudent();
    onNavigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
          <Settings className="w-3.5 h-3.5" />
          <span>ACCOUNT & INTEGRATION PREFERENCES</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
          Platform Settings
        </h1>
        <p className="text-sm text-[#6B7280]">
          Manage GitHub repository sync, LinkedIn proof verification, daily challenge reminders, and account security.
        </p>
      </motion.div>

      {/* Settings Sections */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="space-y-6"
      >
        {/* Profile Details Quick Link */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#111827]">Student Public Profile</h2>
              <p className="text-xs text-[#6B7280]">
                {student.name} ({student.username}) • {student.collegeName}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('/profile/edit')}
            className="px-4 py-2 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] text-xs font-bold rounded-xl transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>Edit Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* GitHub Integration */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <GitCommit className="w-5 h-5 text-[#2563EB]" />
              <div>
                <h3 className="text-sm font-bold text-[#111827]">GitHub Repository Connection</h3>
                <p className="text-xs text-[#6B7280]">Connected as @{student.githubUsername || 'aarav-iitb'}</p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={githubSync}
                onChange={(e) => setGithubSync(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2563EB]"></div>
            </label>
          </div>
          <p className="text-xs text-[#6B7280]">
            Automatic commit verification logs your daily repositories directly to your 60-day challenge record.
          </p>
        </div>

        {/* LinkedIn Integration */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <Linkedin className="w-5 h-5 text-[#0A66C2]" />
              <div>
                <h3 className="text-sm font-bold text-[#111827]">LinkedIn Proof Verification</h3>
                <p className="text-xs text-[#6B7280]">Connected to {student.name}</p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={linkedinSync}
                onChange={(e) => setLinkedinSync(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#0A66C2]"></div>
            </label>
          </div>
          <p className="text-xs text-[#6B7280]">
            Allows post URL validation for public proof of work reflections.
          </p>
        </div>

        {/* Daily Notifications */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-[#F59E0B]" />
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Daily Streak Protection Reminders</h3>
                <p className="text-xs text-[#6B7280]">Alert at 6:00 PM if daily submission is pending</p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={dailyReminders}
                onChange={(e) => setDailyReminders(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#E5E7EB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#2563EB]"></div>
            </label>
          </div>
        </div>

        {/* Account & Session Management */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAFAF8] border border-[#E5E7EB] text-[10px] font-bold text-[#6B7280] uppercase tracking-wider mb-1">
                <Shield className="w-3 h-3 text-[#2563EB]" />
                Account Session
              </div>
              <h3 className="text-sm font-bold text-[#111827]">Active Student Session</h3>
              <p className="text-xs text-[#6B7280]">
                Logged in as <strong>{student.name}</strong> ({student.email || 'aarav.sharma@iitb.ac.in'}).
              </p>
            </div>

            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className="px-4 py-2 bg-white border border-[#E5E7EB] hover:bg-[#FEF2F2] hover:border-[#FEE2E2] text-[#DC2626] text-xs font-bold rounded-xl transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4 text-[#DC2626]" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Save Controls */}
        <div className="flex items-center justify-between pt-4">
          {saved ? (
            <span className="text-xs font-bold text-[#16A34A] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Preferences Saved Successfully!
            </span>
          ) : (
            <span className="text-xs text-[#6B7280]">Changes are automatically stored locally.</span>
          )}

          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-all shadow-2xs flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </motion.div>

      {/* Logout Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
};
