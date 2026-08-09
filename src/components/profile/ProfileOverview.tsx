import React from 'react';
import { Calendar, Flame, Code2, Award, TrendingUp } from 'lucide-react';
import { StreakInfo, StudentStanding, Achievement } from '../../types';

interface ProfileOverviewProps {
  streak: StreakInfo;
  standing: StudentStanding;
  achievements: Achievement[];
  totalBuilds: number;
}

export const ProfileOverview: React.FC<ProfileOverviewProps> = ({
  streak,
  standing,
  achievements,
  totalBuilds,
}) => {
  const unlockedAchievementsCount = achievements.filter((a) => a.unlockedAt).length;
  const daysCompletedPercent = Math.round((streak.totalDaysCompleted / 60) * 100);

  const stats = [
    {
      label: 'Progress',
      value: `${streak.totalDaysCompleted} / 60 Days`,
      subtext: `${daysCompletedPercent}% Complete`,
      icon: Calendar,
      color: 'text-[#2563EB]',
      bgColor: 'bg-[#EFF6FF]',
    },
    {
      label: 'Active Streak',
      value: `${streak.currentStreak} Days`,
      subtext: `Best: ${streak.bestStreak} Days`,
      icon: Flame,
      color: 'text-[#F59E0B]',
      bgColor: 'bg-[#FEF3C7]',
    },
    {
      label: 'Verified Builds',
      value: `${totalBuilds} Repos`,
      subtext: 'GitHub Proof',
      icon: Code2,
      color: 'text-[#16A34A]',
      bgColor: 'bg-[#DCFCE7]',
    },
    {
      label: 'Achievements',
      value: `${unlockedAchievementsCount} Badges`,
      subtext: `${achievements.length - unlockedAchievementsCount} Unlocked`,
      icon: Award,
      color: 'text-[#8B5CF6]',
      bgColor: 'bg-[#F3E8FF]',
    },
    {
      label: 'Cohort Rank',
      value: `#${standing.rank}`,
      subtext: `Top ${standing.percentile}%`,
      icon: TrendingUp,
      color: 'text-[#0284C7]',
      bgColor: 'bg-[#E0F2FE]',
    },
  ];

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 sm:p-5 shadow-2xs">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 divide-x-0 sm:divide-x sm:divide-[#E5E7EB]/60">
        {stats.map((stat, idx) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={idx}
              className={`flex items-center gap-3 ${
                idx !== 0 ? 'sm:pl-4' : ''
              } py-1 sm:py-0`}
            >
              <div
                className={`w-10 h-10 rounded-xl ${stat.bgColor} ${stat.color} flex items-center justify-center shrink-0 shadow-2xs`}
              >
                <IconComponent className="w-5 h-5" />
              </div>

              <div className="min-w-0">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider block leading-none mb-1">
                  {stat.label}
                </span>
                <div className="text-base sm:text-lg font-extrabold text-[#111827] tracking-tight leading-tight truncate">
                  {stat.value}
                </div>
                <div className="text-[11px] font-medium text-[#6B7280] truncate leading-none mt-0.5">
                  {stat.subtext}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

