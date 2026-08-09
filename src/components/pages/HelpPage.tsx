import React from 'react';
import { ShieldCheck, HelpCircle, FileText, Flame, GitCommit, Linkedin, ArrowRight } from 'lucide-react';
import { Footer } from '../footer/Footer';

interface HelpPageProps {
  onNavigate: (path: string) => void;
}

export const HelpPage: React.FC<HelpPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border-b border-[#E5E7EB] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>STUDENT HELP CENTER</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Guidelines & Submission Criteria
          </h1>

          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about GitHub repository formatting, LinkedIn post verification, and maintaining your daily streak.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        {/* Help Cards */}
        <div className="space-y-6">
          
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-[#2563EB]">
              <GitCommit className="w-5 h-5" />
              <h2 className="text-base font-bold text-[#111827]">1. What makes a valid GitHub submission?</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
              Your repository must be <strong>Public</strong>. It should contain source code files that fulfill the daily task requirements, an open-source license (MIT recommended), and a concise commit message detailing what you built today.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-[#0A66C2]">
              <Linkedin className="w-5 h-5" />
              <h2 className="text-base font-bold text-[#111827]">2. How should LinkedIn posts be structured?</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
              Posts should highlight: (1) What feature you built today, (2) One key technical challenge overcome, and (3) A screenshot or short video demonstration. Include the hashtag <strong>#ABTalks60Days</strong> and tag <strong>ABTalks</strong>.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-[#D97706]">
              <Flame className="w-5 h-5 fill-[#F59E0B]" />
              <h2 className="text-base font-bold text-[#111827]">3. What happens if I miss a day?</h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
              Your streak counter resets to 0, but your total builds count and previous verified history remain permanently recorded in your public profile. You can restart your streak immediately with today's active mission.
            </p>
          </div>

        </div>

        {/* Action Link to FAQs */}
        <div className="p-6 bg-white border border-[#E5E7EB] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <div>
            <h3 className="text-sm font-bold text-[#111827]">Have specific questions about cohort standing?</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Explore our comprehensive FAQ section.</p>
          </div>
          <button
            onClick={() => onNavigate('/faq')}
            className="px-4 py-2 bg-[#FAFAF8] border border-[#E5E7EB] hover:bg-white text-[#111827] text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
          >
            Read FAQs →
          </button>
        </div>

      </div>

      <Footer onNavigate={onNavigate} showCTA={false} />
    </div>
  );
};
