import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { StudentProfile } from '../../types';
import { calculateProfileCompletion } from '../../lib/studentStorage';

interface ProfileCompletionProps {
  student: StudentProfile;
  onNavigate: (path: string) => void;
}

export const ProfileCompletion: React.FC<ProfileCompletionProps> = ({ student, onNavigate }) => {
  const completion = calculateProfileCompletion(student);

  if (completion.percentage >= 100) {
    return (
      <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 font-bold shadow-2xs">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#15803D] uppercase tracking-wider">
                Profile Completeness
              </span>
              <span className="text-xs font-mono font-bold bg-[#DCFCE7] text-[#16A34A] px-2 py-0.5 rounded-full">
                100%
              </span>
            </div>
            <p className="text-xs text-[#166534] font-medium mt-0.5">
              Your developer identity is fully complete and verified for recruiters.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('/profile/edit')}
          className="px-4 py-2 bg-white border border-[#BBF7D0] hover:bg-[#DCFCE7] text-[#15803D] font-bold text-xs rounded-xl transition-colors shrink-0 shadow-2xs cursor-pointer"
        >
          Update Details
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-extrabold text-[#111827]">
            Profile Completeness
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-0.5 rounded-full">
            {completion.percentage}% Complete
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#FAFAF8] border border-[#E5E7EB] rounded-full h-3 overflow-hidden p-0.5">
        <div
          className="bg-[#2563EB] h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${completion.percentage}%` }}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#6B7280]">
          💡 <strong>Tip:</strong> {completion.nextRecommendation}
        </p>

        <button
          onClick={() => onNavigate('/profile/edit')}
          className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl transition-colors shadow-2xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
        >
          <span>Complete Profile</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
