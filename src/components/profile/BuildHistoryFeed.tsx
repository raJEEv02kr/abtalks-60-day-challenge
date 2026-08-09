import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GitCommit, Linkedin, ExternalLink, CheckCircle2, Clock, AlertCircle, Code2, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { DailySubmission } from '../../types';
import { MOCK_CHALLENGE_DAYS } from '../../data/mockData';

interface BuildHistoryFeedProps {
  submissions: Record<number, DailySubmission>;
  onNavigate: (path: string) => void;
  limit?: number;
}

export const BuildHistoryFeed: React.FC<BuildHistoryFeedProps> = ({
  submissions,
  onNavigate,
  limit,
}) => {
  const [filter, setFilter] = useState<'all' | 'completed' | 'missed'>('all');
  const [expandedDay, setExpandedDay] = useState<number | null>(12); // Default Day 12 open

  // Convert submissions record to list sorted descending by dayNumber
  const submissionList = (Object.values(submissions) as DailySubmission[])
    .filter((s) => s.status !== 'not_started')
    .sort((a, b) => b.dayNumber - a.dayNumber);

  const filteredList = submissionList.filter((item) => {
    if (filter === 'completed') return item.status === 'completed';
    if (filter === 'missed') return item.status === 'missed';
    return true;
  });

  const displayedList = limit ? filteredList.slice(0, limit) : filteredList;

  const toggleExpand = (dayNumber: number) => {
    setExpandedDay((prev) => (prev === dayNumber ? null : dayNumber));
  };

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#2563EB]" />
            <h2 className="text-lg font-bold text-[#111827]">Proof of Work & Build History</h2>
          </div>
          <p className="text-xs text-[#6B7280] mt-1">
            Every daily submission backed by public GitHub repositories and LinkedIn breakdowns.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="inline-flex p-1 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-white text-[#2563EB] shadow-2xs border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            All Submissions ({submissionList.length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'completed'
                ? 'bg-white text-[#16A34A] shadow-2xs border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Verified ({submissionList.filter((s) => s.status === 'completed').length})
          </button>
          <button
            onClick={() => setFilter('missed')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
              filter === 'missed'
                ? 'bg-white text-[#DC2626] shadow-2xs border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Missed ({submissionList.filter((s) => s.status === 'missed').length})
          </button>
        </div>
      </div>

      {/* Empty State when zero builds exist */}
      {submissionList.length === 0 ? (
        <div className="bg-[#FAFAF8] border border-dashed border-[#E5E7EB] rounded-xl p-8 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mx-auto">
            <Code2 className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#111827]">No Builds Recorded Yet</h3>
          <p className="text-xs text-[#6B7280] max-w-md mx-auto leading-relaxed">
            Your first build will appear here once you complete Day 1 and submit your GitHub commit and LinkedIn proof.
          </p>
          <button
            onClick={() => onNavigate('/day/1')}
            className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-lg shadow-2xs transition-colors cursor-pointer"
          >
            <span>Start Day 1 Task</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : filteredList.length === 0 ? (
        <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-6 text-center text-xs text-[#6B7280]">
          No submissions found for the selected filter.
        </div>
      ) : (
        /* Accordion Build List Feed */
        <div className="space-y-3">
          {displayedList.map((sub) => {
            const task = MOCK_CHALLENGE_DAYS[sub.dayNumber] || {
              dayNumber: sub.dayNumber,
              title: `Day ${sub.dayNumber} Challenge Task`,
              description: 'Daily engineering mission focused on fullstack problem solving.',
              track: 'fullstack',
            };

            const isCompleted = sub.status === 'completed';
            const isMissed = sub.status === 'missed';
            const isExpanded = expandedDay === sub.dayNumber;

            return (
              <div
                key={sub.dayNumber}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isCompleted
                    ? 'bg-white border-[#E5E7EB] hover:border-[#2563EB]/40 shadow-2xs'
                    : 'bg-[#FEF2F2]/50 border-[#FCA5A5]'
                }`}
              >
                {/* Header Row Bar */}
                <div
                  onClick={() => toggleExpand(sub.dayNumber)}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none hover:bg-[#FAFAF8] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#2563EB]/20 text-xs font-mono font-bold text-[#2563EB]">
                      Day {sub.dayNumber < 10 ? `0${sub.dayNumber}` : sub.dayNumber}
                    </span>

                    <h3 className="text-sm sm:text-base font-bold text-[#111827] truncate">
                      {task.title}
                    </h3>

                    {isCompleted && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </span>
                    )}

                    {isMissed && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-[#DC2626] bg-[#FEE2E2] px-2.5 py-0.5 rounded-full shrink-0">
                        <AlertCircle className="w-3 h-3" />
                        Missed
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {sub.proof?.submittedAt && (
                      <span className="text-[11px] text-[#6B7280] hidden md:flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#9CA3AF]" />
                        {new Date(sub.proof.submittedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    )}

                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#6B7280]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                    )}
                  </div>
                </div>

                {/* Expanded Accordion Body */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="border-t border-[#E5E7EB] bg-[#FAFAF8] p-4 sm:p-5 space-y-4 text-xs"
                    >
                      <p className="text-[#6B7280] leading-relaxed">
                        {('shortDescription' in task ? task.shortDescription : '') || 'Fullstack engineering task focused on clean architecture, modular state handling, and public proof of work.'}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        {/* Links */}
                        {isCompleted && sub.proof ? (
                          <div className="flex flex-wrap items-center gap-2">
                            {sub.proof.githubRepoUrl && (
                              <a
                                href={sub.proof.githubRepoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3.5 py-2 bg-white border border-[#E5E7EB] hover:border-[#2563EB] text-[#111827] rounded-xl font-semibold inline-flex items-center gap-1.5 transition-all shadow-2xs"
                              >
                                <GitCommit className="w-3.5 h-3.5 text-[#2563EB]" />
                                <span>GitHub Repository</span>
                                <ExternalLink className="w-3 h-3 text-[#9CA3AF]" />
                              </a>
                            )}

                            {sub.proof.linkedinPostUrl && (
                              <a
                                href={sub.proof.linkedinPostUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3.5 py-2 bg-white border border-[#E5E7EB] hover:border-[#0A66C2] text-[#111827] rounded-xl font-semibold inline-flex items-center gap-1.5 transition-all shadow-2xs"
                              >
                                <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                                <span>LinkedIn Reflection Post</span>
                                <ExternalLink className="w-3 h-3 text-[#9CA3AF]" />
                              </a>
                            )}
                          </div>
                        ) : isMissed ? (
                          <span className="text-[#DC2626] font-medium italic">
                            Missed day record. Complete today's mission to regain momentum!
                          </span>
                        ) : null}

                        {/* View Challenge button */}
                        <button
                          onClick={() => onNavigate(`/day/${sub.dayNumber}`)}
                          className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer ml-auto"
                        >
                          <span>Open Day {sub.dayNumber} Challenge</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {limit && filteredList.length > limit && (
            <div className="pt-2 text-center">
              <button
                onClick={() => onNavigate('/builds')}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#FAFAF8] hover:bg-[#EFF6FF] border border-[#E5E7EB] hover:border-[#2563EB]/30 text-[#2563EB] text-xs font-bold rounded-xl transition-all shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View All Builds ({filteredList.length})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

