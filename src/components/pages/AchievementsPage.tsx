import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Flame, CheckCircle2 } from 'lucide-react';
import { ProfileAchievements } from '../profile/ProfileAchievements';
import { MOCK_STUDENT_DASHBOARD } from '../../data/mockData';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';

interface AchievementsPageProps {
  onNavigate: (path: string) => void;
}

export const AchievementsPage: React.FC<AchievementsPageProps> = ({ onNavigate }) => {
  const earnedCount = MOCK_STUDENT_DASHBOARD.achievements.filter((a) => !!a.unlockedAt).length;

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-10 -right-20" />
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
          <Trophy className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>STUDENT MILESTONES & BADGES</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
          Achievements & Milestones
        </h1>
        <p className="text-sm text-[#6B7280] max-w-2xl">
          Unlock verified engineering badges as you maintain daily streaks, complete challenge milestones, and ship production repositories.
        </p>

        {/* Milestone Stats */}
        <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#E5E7EB] text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
            <span className="font-bold text-[#111827]">{earnedCount} of {MOCK_STUDENT_DASHBOARD.achievements.length} Badges Unlocked</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#F59E0B]" />
            <span className="font-semibold text-[#6B7280]">Next: Day 30 Halfway Finisher</span>
          </div>
        </div>
      </motion.div>

      {/* Embedded Complete Achievements Grid */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <ProfileAchievements
          achievements={MOCK_STUDENT_DASHBOARD.achievements}
          onNavigate={onNavigate}
        />
      </motion.div>
    </PageTransition>
  );
};
