import React, { useState } from 'react';
import { Flame, GitCommit, Linkedin, Calendar, GraduationCap, Trophy, Share2, ShieldCheck, UserCheck, Edit3, CheckCircle2 } from 'lucide-react';
import { StudentProfile, StreakInfo, StudentStanding } from '../../types';
import { ProfileBanner } from './ProfileBanner';

interface ProfileHeaderProps {
  student: StudentProfile;
  streak: StreakInfo;
  standing: StudentStanding;
  todayDayNumber: number;
  onNavigate: (path: string) => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  student,
  streak,
  standing,
  todayDayNumber,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const shareUrl = window.location.origin + `/profile`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const trackLabel = {
    fullstack: 'Fullstack Web',
    frontend: 'Frontend Engineering',
    backend: 'Backend & Systems',
    ai_ml: 'AI & ML Engineering',
    devops: 'DevOps & Cloud',
  }[student.track] || 'Software Engineering';

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 sm:p-8 shadow-2xs relative">
      
      {/* Banner & Overlapping Avatar */}
      <ProfileBanner student={student} onNavigate={onNavigate} />

      {/* Identity & Actions Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pt-2">
        
        {/* Left: Name, Username, Headline, Bio, Metadata */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
              {student.name}
            </h1>

            <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#2563EB]/20 text-[#2563EB] text-xs font-bold">
              @{student.username}
            </span>

            <span className="px-2.5 py-0.5 rounded-full bg-[#F3F4F6] text-[#374151] text-xs font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
              {student.collegeName}
            </span>
          </div>

          {/* Headline */}
          {student.headline && (
            <p className="text-xs sm:text-sm font-bold text-[#2563EB] leading-snug">
              {student.headline}
            </p>
          )}

          {/* Bio */}
          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            {student.bio || 'No bio written yet. Tell fellow student builders what you are constructing!'}
          </p>

          {/* Context Pills */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111827]">
              <GraduationCap className="w-4 h-4 text-[#2563EB]" />
              {student.education?.institution || student.collegeName} (Class of {student.graduationYear})
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[#2563EB]">
              <Calendar className="w-3.5 h-3.5" />
              {trackLabel} Track
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5 text-[#16A34A] font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              Joined {new Date(student.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Right: Badges & Profile Primary Actions */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 w-full lg:w-auto shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E5E7EB]">
          
          {/* Streak & Rank Badges */}
          <div className="flex items-center gap-2">
            <div className="px-3.5 py-1.5 bg-[#111827] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-2xs">
              <Flame className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              <span>{streak.currentStreak} Day Streak</span>
            </div>

            <div className="px-3.5 py-1.5 bg-[#FAFAF8] border border-[#E5E7EB] text-[#111827] rounded-xl text-xs font-semibold flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Rank #{standing.rank}</span>
            </div>
          </div>

          {/* Action Buttons: Edit Profile & Share Profile */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('/profile/edit')}
              className="flex-1 sm:flex-none px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>

            <button
              onClick={handleShare}
              className="flex-1 sm:flex-none px-4 py-2 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{copied ? 'Link Copied!' : 'Share Profile'}</span>
            </button>
          </div>

          {copied && (
            <div className="px-3 py-1 bg-[#16A34A] text-white text-[10px] font-bold rounded-md shadow-2xs flex items-center gap-1 animate-fade-in">
              <CheckCircle2 className="w-3 h-3" />
              Profile link copied to clipboard
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
