import React from 'react';
import { motion } from 'motion/react';
import { GitCommit } from 'lucide-react';
import { BuildHistoryFeed } from '../profile/BuildHistoryFeed';
import { MOCK_STUDENT_DASHBOARD } from '../../data/mockData';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';

interface BuildsPageProps {
  onNavigate: (path: string) => void;
}

export const BuildsPage: React.FC<BuildsPageProps> = ({ onNavigate }) => {
  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-10 -right-20" />
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
          <GitCommit className="w-3.5 h-3.5" />
          <span>PROOF OF WORK ARCHIVE</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
          Verified Build History
        </h1>
        <p className="text-sm text-[#6B7280] max-w-2xl">
          Complete log of all daily coding projects, repository commits, and public LinkedIn posts. Every build is verifiable by tech recruiters and engineering peers.
        </p>
      </motion.div>

      {/* Embedded Full Build History Feed with Search & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <BuildHistoryFeed
          submissions={MOCK_STUDENT_DASHBOARD.submissions}
          onNavigate={onNavigate}
        />
      </motion.div>
    </PageTransition>
  );
};
