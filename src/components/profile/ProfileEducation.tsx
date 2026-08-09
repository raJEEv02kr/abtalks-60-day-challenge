import React from 'react';
import { GraduationCap, Building2, Calendar, Plus } from 'lucide-react';
import { Education } from '../../types';

interface ProfileEducationProps {
  education?: Education;
  collegeName: string;
  graduationYear: number;
  onNavigate: (path: string) => void;
}

export const ProfileEducation: React.FC<ProfileEducationProps> = ({
  education,
  collegeName,
  graduationYear,
  onNavigate,
}) => {
  const instName = education?.institution || collegeName;
  const degree = education?.degree || 'Undergraduate Degree';
  const field = education?.fieldOfStudy || 'Computer Science & Engineering';
  const gradYr = education?.graduationYear || graduationYear;

  const hasEducation = Boolean(instName);

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
            <GraduationCap className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-extrabold text-[#111827] uppercase tracking-wider">
            Academic Background
          </h3>
        </div>
      </div>

      {hasEducation ? (
        <div className="p-4 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center shrink-0 text-[#2563EB] font-bold shadow-2xs">
            <Building2 className="w-5 h-5" />
          </div>

          <div className="space-y-1 flex-1">
            <h4 className="text-sm font-bold text-[#111827]">{instName}</h4>
            <p className="text-xs text-[#4B5563] font-medium">
              {degree} {field ? `in ${field}` : ''}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280] pt-0.5">
              <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Expected Graduation: Class of {gradYr}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl text-center space-y-3">
          <p className="text-xs text-[#6B7280]">
            Add your education details to complete your student builder profile.
          </p>
          <button
            onClick={() => onNavigate('/profile/edit')}
            className="px-4 py-2 bg-[#2563EB] text-white text-xs font-bold rounded-xl shadow-2xs inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#1D4ED8] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Education</span>
          </button>
        </div>
      )}
    </div>
  );
};
