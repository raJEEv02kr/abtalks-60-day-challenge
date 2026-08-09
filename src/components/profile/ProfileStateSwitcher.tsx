import React from 'react';
import { UserCheck, AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';

export type ProfileViewMode = 'active' | 'missed' | 'empty';

interface ProfileStateSwitcherProps {
  currentMode: ProfileViewMode;
  onModeChange: (mode: ProfileViewMode) => void;
}

export const ProfileStateSwitcher: React.FC<ProfileStateSwitcherProps> = ({
  currentMode,
  onModeChange,
}) => {
  return (
    <div className="bg-[#111827] text-white rounded-xl p-3 sm:p-4 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs mb-6 border border-[#1F2937]">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-[#2563EB]/20 text-[#2563EB] flex items-center justify-center shrink-0">
          <RefreshCw className="w-3.5 h-3.5" />
        </div>
        <div>
          <span className="font-bold text-white block">Profile Interactive Demo Switcher</span>
          <span className="text-[11px] text-[#9CA3AF]">
            Test profile under different student states
          </span>
        </div>
      </div>

      <div className="inline-flex items-center gap-1.5 p-1 bg-[#1F2937] rounded-lg border border-[#374151] w-full sm:w-auto justify-center">
        <button
          onClick={() => onModeChange('active')}
          className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            currentMode === 'active'
              ? 'bg-[#2563EB] text-white shadow-xs'
              : 'text-[#9CA3AF] hover:text-white'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" />
          <span>Active Streak (Day 11)</span>
        </button>

        <button
          onClick={() => onModeChange('missed')}
          className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            currentMode === 'missed'
              ? 'bg-[#F59E0B] text-white shadow-xs'
              : 'text-[#9CA3AF] hover:text-white'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Missed Day State</span>
        </button>

        <button
          onClick={() => onModeChange('empty')}
          className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
            currentMode === 'empty'
              ? 'bg-[#374151] text-white shadow-xs'
              : 'text-[#9CA3AF] hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>New Student (Empty)</span>
        </button>
      </div>
    </div>
  );
};
