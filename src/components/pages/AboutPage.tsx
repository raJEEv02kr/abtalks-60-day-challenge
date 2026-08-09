import React from 'react';
import { ShieldCheck, Flame, CheckCircle2, Trophy, Users, GitCommit, Linkedin, ArrowRight, Code2 } from 'lucide-react';
import { Footer } from '../footer/Footer';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border-b border-[#E5E7EB] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <Code2 className="w-3.5 h-3.5" />
            <span>THE ABTALKS PHILOSOPHY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            Proof of Work Over Passive Certificates
          </h1>

          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            ABTalks was born out of a simple observation: most engineering graduates hold dozens of online course certificates, but cannot show a single public code repository. We set out to change that.
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        
        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
              <GitCommit className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">60 Daily Commits</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Daily engineering discipline turns theoretical knowledge into muscular problem-solving habit.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold">
              <Linkedin className="w-5 h-5 text-[#0A66C2]" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">Public Breakdown</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Explaining technical trade-offs publicly builds articulate engineers recruiters actually reach out to.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center font-bold">
              <Flame className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">Unbroken Momentum</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Streaks create accountability. Missed days impact profile standings, encouraging daily commitment.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-2xs space-y-6">
          <h2 className="text-xl font-bold text-[#111827]">Why 60 Days?</h2>
          <div className="space-y-4 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            <p>
              Cognitive psychology shows that habits require 66 days on average to become second nature. 60 days of deliberate, daily coding pushes engineering students past the frustration phase directly into high-output confidence.
            </p>
            <p>
              When a recruiter visits an ABTalks student’s profile, they don’t see a generic PDF badge. They see 60 verified GitHub commits, 60 public reflections, and a complete timeline of verified builds.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#111827] text-white font-bold flex items-center justify-center text-xs">
                AB
              </div>
              <div>
                <span className="text-xs font-bold text-[#111827] block">ABTalks Engineering Initiative</span>
                <span className="text-[11px] text-[#6B7280]">Empowering 10,000+ Student Builders</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('/signin')}
              className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold rounded-xl shadow-2xs inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>Join the Challenge</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      <Footer onNavigate={onNavigate} showCTA={true} />
    </div>
  );
};
