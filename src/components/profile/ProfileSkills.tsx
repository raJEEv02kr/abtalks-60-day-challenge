import React from 'react';
import { Code2, Sparkles, Plus } from 'lucide-react';

interface ProfileSkillsProps {
  skills: string[];
  interests: string[];
  onNavigate: (path: string) => void;
}

export const ProfileSkills: React.FC<ProfileSkillsProps> = ({ skills, interests, onNavigate }) => {
  const hasSkills = skills && skills.length > 0;
  const hasInterests = interests && interests.length > 0;

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-6">
      
      {/* Technical Skills Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
              <Code2 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-[#111827] uppercase tracking-wider">
              Technical Stack & Skills
            </h3>
          </div>
          <span className="text-[11px] font-bold text-[#6B7280]">
            {skills.length} {skills.length === 1 ? 'skill' : 'skills'} listed
          </span>
        </div>

        {hasSkills ? (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-[#FAFAF8] border border-[#E5E7EB] hover:border-[#2563EB]/40 text-[#111827] rounded-lg text-xs font-semibold transition-colors shadow-2xs"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <div className="p-4 bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl text-center space-y-2">
            <p className="text-xs text-[#6B7280]">
              Tell other builders what technologies you are learning and working with.
            </p>
            <button
              onClick={() => onNavigate('/profile/edit')}
              className="px-3 py-1 bg-[#2563EB] text-white rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Skills</span>
            </button>
          </div>
        )}
      </div>

      <div className="border-t border-[#E5E7EB]" />

      {/* Engineering Interests Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDF4] text-[#16A34A] flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-[#111827] uppercase tracking-wider">
              Engineering Focus & Interests
            </h3>
          </div>
          <span className="text-[11px] font-bold text-[#6B7280]">
            {interests.length} areas
          </span>
        </div>

        {hasInterests ? (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {interests.map((interest, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-[#EFF6FF] border border-[#2563EB]/20 text-[#2563EB] rounded-lg text-xs font-semibold shadow-2xs"
              >
                {interest}
              </span>
            ))}
          </div>
        ) : (
          <div className="p-4 bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl text-center space-y-2">
            <p className="text-xs text-[#6B7280]">
              Add topics you are passionate about (e.g., Open Source, System Architecture).
            </p>
            <button
              onClick={() => onNavigate('/profile/edit')}
              className="px-3 py-1 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Add Interests</span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
