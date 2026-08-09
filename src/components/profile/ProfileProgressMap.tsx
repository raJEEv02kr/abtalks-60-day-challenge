import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CheckCircle2, Flame, AlertCircle, Lock, ArrowRight, Layers, X, Eye, Code2 } from 'lucide-react';
import { DailySubmission, StreakInfo } from '../../types';

interface ProfileProgressMapProps {
  submissions: Record<number, DailySubmission>;
  streak: StreakInfo;
  todayDayNumber: number;
  onSelectDay?: (dayNumber: number) => void;
  onNavigate: (path: string) => void;
}

export const ProfileProgressMap: React.FC<ProfileProgressMapProps> = ({
  submissions,
  streak,
  todayDayNumber,
  onSelectDay,
  onNavigate,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPhase, setSelectedPhase] = useState<'all' | 'phase1' | 'phase2' | 'phase3'>('all');
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  const daysArray = Array.from({ length: 60 }, (_, i) => i + 1);

  const filteredDays = daysArray.filter((day) => {
    if (selectedPhase === 'phase1') return day >= 1 && day <= 20;
    if (selectedPhase === 'phase2') return day >= 21 && day <= 40;
    if (selectedPhase === 'phase3') return day >= 41 && day <= 60;
    return true;
  });

  const completedCount = (Object.values(submissions) as DailySubmission[]).filter((s) => s.status === 'completed').length;
  const progressPercent = Math.round((completedCount / 60) * 100);

  return (
    <>
      {/* COMPACT JOURNEY SUMMARY CARD */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-5 hover:border-[#2563EB]/30 transition-all">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#2563EB]" />
              <h2 className="text-base font-extrabold text-[#111827]">60-DAY JOURNEY SUMMARY</h2>
            </div>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Day {todayDayNumber} of 60 • {progressPercent}% Completed • {streak.currentStreak} Day Streak
            </p>
          </div>

          <button
            onClick={() => onNavigate('/progress')}
            className="px-4 py-2 bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] border border-[#2563EB]/20 text-xs font-bold rounded-xl transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <span>View Full Progress</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Primary Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#111827] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
              {completedCount} of 60 Days Completed
            </span>
            <span className="text-[#2563EB] font-bold">{progressPercent}%</span>
          </div>
          <div className="h-2.5 w-full bg-[#F3F4F6] rounded-full overflow-hidden border border-[#E5E7EB]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-to-r from-[#2563EB] to-[#16A34A] rounded-full"
            />
          </div>
        </div>

        {/* Quick Trail Mini Snapshot */}
        <div className="grid grid-cols-10 sm:grid-cols-20 gap-1 pt-1">
          {daysArray.slice(0, 20).map((dayNum) => {
            const sub = submissions[dayNum];
            const isCompleted = sub?.status === 'completed';
            const isToday = dayNum === todayDayNumber;

            return (
              <motion.div
                key={dayNum}
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.15 }}
                title={`Day ${dayNum}: ${isCompleted ? 'Completed' : isToday ? 'Today\'s Task' : 'Upcoming'}`}
                className={`aspect-square rounded text-[9px] font-mono font-bold flex items-center justify-center cursor-pointer transition-colors ${
                  isCompleted
                    ? 'bg-[#16A34A] text-white shadow-2xs'
                    : isToday
                    ? 'bg-[#EFF6FF] text-[#2563EB] border-2 border-[#2563EB] ring-2 ring-[#2563EB]/20 animate-pulse'
                    : 'bg-[#FAFAF8] text-[#9CA3AF] border border-[#E5E7EB]'
                }`}
              >
                {dayNum}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* DETAILED 60-DAY JOURNEY MODAL / SHEET */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-[#111827]/40 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl bg-white border border-[#E5E7EB] rounded-2xl shadow-xl p-6 sm:p-8 z-10 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
                <div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#2563EB]" />
                    <h2 className="text-xl font-extrabold text-[#111827]">60-Day Interactive Progression Map</h2>
                  </div>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Click any day to inspect mission status, GitHub proof, or start today's task.
                  </p>
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8] rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Phase Filter Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAFAF8] p-2 rounded-xl border border-[#E5E7EB]">
                <span className="text-xs font-bold text-[#111827] px-2">Phase View:</span>
                <div className="inline-flex p-1 bg-white border border-[#E5E7EB] rounded-lg text-xs font-semibold">
                  <button
                    onClick={() => setSelectedPhase('all')}
                    className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                      selectedPhase === 'all' ? 'bg-[#2563EB] text-white' : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    All 60 Days
                  </button>
                  <button
                    onClick={() => setSelectedPhase('phase1')}
                    className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                      selectedPhase === 'phase1' ? 'bg-[#2563EB] text-white' : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    Days 1-20
                  </button>
                  <button
                    onClick={() => setSelectedPhase('phase2')}
                    className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                      selectedPhase === 'phase2' ? 'bg-[#2563EB] text-white' : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    Days 21-40
                  </button>
                  <button
                    onClick={() => setSelectedPhase('phase3')}
                    className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                      selectedPhase === 'phase3' ? 'bg-[#2563EB] text-white' : 'text-[#6B7280] hover:text-[#111827]'
                    }`}
                  >
                    Days 41-60
                  </button>
                </div>
              </div>

              {/* 60 Days Grid */}
              <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-12 gap-2 pt-2">
                {filteredDays.map((dayNum) => {
                  const sub = submissions[dayNum];
                  const isCompleted = sub?.status === 'completed';
                  const isMissed = sub?.status === 'missed';
                  const isToday = dayNum === todayDayNumber;

                  return (
                    <button
                      key={dayNum}
                      onMouseEnter={() => setHoveredDay(dayNum)}
                      onMouseLeave={() => setHoveredDay(null)}
                      onClick={() => {
                        setIsModalOpen(false);
                        if (onSelectDay) onSelectDay(dayNum);
                        onNavigate(`/day/${dayNum}`);
                      }}
                      className={`aspect-square rounded-xl border text-xs font-mono font-bold flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                        isCompleted
                          ? 'bg-[#16A34A] text-white border-[#16A34A] shadow-2xs hover:scale-105'
                          : isMissed
                          ? 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5] hover:bg-[#FEE2E2]'
                          : isToday
                          ? 'bg-[#EFF6FF] text-[#2563EB] border-2 border-[#2563EB] shadow-xs ring-2 ring-[#2563EB]/20 hover:scale-105'
                          : 'bg-[#FAFAF8] text-[#9CA3AF] border-[#E5E7EB] hover:border-[#CBD5E1] hover:text-[#111827]'
                      }`}
                    >
                      <span>{dayNum < 10 ? `0${dayNum}` : dayNum}</span>
                      {isCompleted && <span className="text-[9px]">✓</span>}
                      {isMissed && <span className="text-[9px]">✕</span>}
                      {isToday && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-0.5" />}
                    </button>
                  );
                })}
              </div>

              {/* Day Hover Preview Bar */}
              {hoveredDay && (
                <div className="p-3 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs flex items-center justify-between">
                  <span className="font-bold text-[#111827]">
                    Day {hoveredDay}: {submissions[hoveredDay]?.status === 'completed' ? 'Verified Submission' : hoveredDay === todayDayNumber ? 'Today\'s Active Mission' : 'Upcoming Challenge'}
                  </span>
                  <span className="text-[#2563EB] font-semibold flex items-center gap-1">
                    Click to Open Challenge <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              )}

              {/* Modal Legend */}
              <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280]">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#16A34A]" /> Verified ({completedCount})</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#EFF6FF] border-2 border-[#2563EB]" /> Today's Task</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#FEF2F2] border border-[#FCA5A5]" /> Missed</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#FAFAF8] border border-[#E5E7EB]" /> Upcoming</span>
                </div>

                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    onNavigate(`/day/${todayDayNumber}`);
                  }}
                  className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>Continue Day {todayDayNumber}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

