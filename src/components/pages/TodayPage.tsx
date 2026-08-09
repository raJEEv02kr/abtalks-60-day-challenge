import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ArrowRight, CheckCircle2, Flame, GitCommit, Linkedin, Clock, Target, Layers } from 'lucide-react';
import { MOCK_CHALLENGE_DAYS, MOCK_STUDENT_DASHBOARD } from '../../data/mockData';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';

interface TodayPageProps {
  onNavigate: (path: string) => void;
}

export const TodayPage: React.FC<TodayPageProps> = ({ onNavigate }) => {
  const todayDay = 12;
  const challenge = MOCK_CHALLENGE_DAYS[todayDay];
  const submission = MOCK_STUDENT_DASHBOARD.submissions[todayDay];
  const isCompleted = submission?.status === 'completed';

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-10 -right-20" />
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <Calendar className="w-3.5 h-3.5" />
            <span>DAILY COMMAND CENTER • DAY {todayDay} OF 60</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Today's Challenge Mission
          </h1>
          <p className="text-sm text-[#6B7280] max-w-xl">
            Focus on today's single objective. Complete your build, commit code to GitHub, post on LinkedIn, and protect your streak.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <div className="px-4 py-3 bg-[#111827] text-white rounded-xl text-center shadow-2xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#F59E0B]">
              <Flame className="w-4 h-4 fill-[#F59E0B]" />
              <span>{MOCK_STUDENT_DASHBOARD.streak.currentStreak} Day Streak</span>
            </div>
            <span className="text-[10px] text-gray-400">Consistency Active</span>
          </div>

          <button
            onClick={() => onNavigate(`/day/${todayDay}`)}
            className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{isCompleted ? 'Review Submission' : 'Start Today\'s Build'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Main Mission Briefing Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
          <div>
            <span className="text-xs font-mono font-bold text-[#2563EB] uppercase tracking-wider">
              {challenge.track} track • Phase 1
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] mt-1">
              Day {todayDay}: {challenge.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="px-3 py-1 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-xs font-semibold text-[#6B7280] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
              Est. {challenge.estimatedEffortMinutes} mins
            </span>
            <span className="px-3 py-1 bg-[#DCFCE7] text-[#16A34A] rounded-lg text-xs font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? 'Verified' : 'Pending Proof'}
            </span>
          </div>
        </div>

        {/* Objective & Description */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
            <Target className="w-4 h-4 text-[#2563EB]" />
            Mission Objective
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed">
            {challenge.fullDescription || challenge.shortDescription}
          </p>
        </div>

        {/* Requirements Checklist */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#2563EB]" />
            Submission Checklist
          </h3>
          <ul className="space-y-2">
            {challenge.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] bg-[#FAFAF8] p-3 rounded-xl border border-[#E5E7EB]">
                <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${isCompleted ? 'text-[#16A34A]' : 'text-[#9CA3AF]'}`} />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Proof Requirement Note */}
        <div className="pt-4 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#111827] font-semibold">
              <GitCommit className="w-4 h-4 text-[#2563EB]" />
              GitHub Repo Required
            </span>
            <span className="flex items-center gap-1 text-[#111827] font-semibold">
              <Linkedin className="w-4 h-4 text-[#0A66C2]" />
              LinkedIn Post Required
            </span>
          </div>

          <button
            onClick={() => onNavigate(`/day/${todayDay}`)}
            className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <span>Open Day {todayDay} Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </PageTransition>
  );
};
