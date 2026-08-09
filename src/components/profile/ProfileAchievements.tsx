import React from 'react';
import { motion } from 'motion/react';
import { Award, Flame, Zap, Trophy, Rocket, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Achievement } from '../../types';

interface ProfileAchievementsProps {
  achievements: Achievement[];
  onNavigate?: (path: string) => void;
  limit?: number;
}

export const ProfileAchievements: React.FC<ProfileAchievementsProps> = ({
  achievements,
  onNavigate,
  limit,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Rocket':
        return Rocket;
      case 'Flame':
        return Flame;
      case 'Zap':
        return Zap;
      case 'Trophy':
        return Trophy;
      default:
        return Award;
    }
  };

  const displayed = limit ? achievements.slice(0, limit) : achievements;

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#2563EB]" />
            <h2 className="text-lg font-bold text-[#111827]">Milestones & Unlocked Achievements</h2>
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            Earn verified badges as you maintain daily momentum and hit major build milestones.
          </p>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate('/achievements')}
            className="px-4 py-2 bg-[#FAFAF8] hover:bg-[#EFF6FF] border border-[#E5E7EB] hover:border-[#2563EB]/30 text-[#2563EB] text-xs font-bold rounded-xl transition-all shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>View All Achievements</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayed.map((ach) => {
          const IconComp = getIcon(ach.iconName);
          const isUnlocked = !!ach.unlockedAt;

          return (
            <motion.div
              key={ach.id}
              whileHover={{ y: -2, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className={`p-5 rounded-xl border transition-all flex flex-col justify-between ${
                isUnlocked
                  ? 'bg-white border-[#E5E7EB] shadow-2xs hover:border-[#2563EB]/40 hover:shadow-xs'
                  : 'bg-[#FAFAF8] border-[#E5E7EB] opacity-75'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isUnlocked
                        ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20 shadow-2xs'
                        : 'bg-[#F3F4F6] text-[#9CA3AF]'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>

                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#6B7280] bg-[#F3F4F6] px-2 py-0.5 rounded-full">
                      <Lock className="w-3 h-3 text-[#9CA3AF]" /> Locked
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-[#111827]">{ach.title}</h3>
                <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{ach.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E5E7EB]">
                {isUnlocked ? (
                  <div className="text-[11px] font-medium text-[#16A34A]">
                    Unlocked on {ach.unlockedAt}
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[#6B7280]">
                      <span>Progress</span>
                      <span>{ach.progressPercentage || 0}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${ach.progressPercentage || 0}%` }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-[#2563EB] rounded-full"
                      />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

