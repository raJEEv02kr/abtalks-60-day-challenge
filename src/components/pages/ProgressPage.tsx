import React from 'react';
import { motion } from 'motion/react';
import { Layers, CheckCircle2, Flame, Zap, Target } from 'lucide-react';
import { ProfileProgressMap } from '../profile/ProfileProgressMap';
import { MOCK_STUDENT_DASHBOARD } from '../../data/mockData';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

interface ProgressPageProps {
  onNavigate: (path: string) => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({ onNavigate }) => {
  const completedCount = Object.values(MOCK_STUDENT_DASHBOARD.submissions).filter((s) => s.status === 'completed').length;
  const progressPercent = Math.round((completedCount / 60) * 100);
  const animatedPercent = useAnimatedCounter(progressPercent, 800);
  const animatedStreak = useAnimatedCounter(MOCK_STUDENT_DASHBOARD.streak.currentStreak, 700);

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 relative overflow-hidden">
      <AtmosphericGlow size="xl" intensity="subtle" className="top-0 left-1/2 -translate-x-1/2" />
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
          <Layers className="w-3.5 h-3.5" />
          <span>PROGRESS & JOURNEY ANALYTICS</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
          60-Day Consistency Engine
        </h1>
        <p className="text-sm text-[#6B7280] max-w-2xl">
          Track your complete transformation from Day 01 setup to Day 60 graduation. Every submission builds your visible GitHub contribution matrix and LinkedIn portfolio.
        </p>

        {/* Top Analytics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E5E7EB]">
          <div className="bg-[#FAFAF8] p-4 rounded-xl border border-[#E5E7EB]">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Completion Rate</span>
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
            </div>
            <div className="text-2xl font-extrabold text-[#111827] mt-1">{progressPercent}%</div>
            <div className="text-[11px] text-[#16A34A] font-semibold mt-0.5">{completedCount} of 60 Days</div>
          </div>

          <div className="bg-[#FAFAF8] p-4 rounded-xl border border-[#E5E7EB]">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Current Streak</span>
              <Flame className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="text-2xl font-extrabold text-[#111827] mt-1">{MOCK_STUDENT_DASHBOARD.streak.currentStreak} Days</div>
            <div className="text-[11px] text-[#6B7280] mt-0.5">Best: {MOCK_STUDENT_DASHBOARD.streak.bestStreak} Days</div>
          </div>

          <div className="bg-[#FAFAF8] p-4 rounded-xl border border-[#E5E7EB]">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Total Builds</span>
              <Zap className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-2xl font-extrabold text-[#111827] mt-1">{completedCount} Repos</div>
            <div className="text-[11px] text-[#2563EB] font-semibold mt-0.5">Verified Code</div>
          </div>

          <div className="bg-[#FAFAF8] p-4 rounded-xl border border-[#E5E7EB]">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Current Phase</span>
              <Target className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-2xl font-extrabold text-[#111827] mt-1">Phase 1</div>
            <div className="text-[11px] text-[#6B7280] mt-0.5">Days 1–20 Foundations</div>
          </div>
        </div>
      </motion.div>

      {/* Embedded Complete 60-Day Interactive Progress Map */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <ProfileProgressMap
          submissions={MOCK_STUDENT_DASHBOARD.submissions}
          streak={MOCK_STUDENT_DASHBOARD.streak}
          todayDayNumber={12}
          onNavigate={onNavigate}
        />
      </motion.div>
    </PageTransition>
  );
};
