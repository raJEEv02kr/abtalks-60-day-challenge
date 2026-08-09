import React from 'react';
import { Calendar, GitCommit, Linkedin, Flame, CheckCircle2, Award, ShieldCheck, ArrowRight, Zap, Clock } from 'lucide-react';
import { Footer } from '../footer/Footer';

interface HowItWorksPageProps {
  onNavigate: (path: string) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border-b border-[#E5E7EB] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <Zap className="w-3.5 h-3.5" />
            <span>DAILY RHYTHM & METHODOLOGY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight">
            How the 60-Day Challenge Works
          </h1>

          <p className="text-base sm:text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
            A structured, repeatable daily workflow designed to fit alongside your college classes while building a world-class public engineering portfolio.
          </p>
        </div>
      </div>

      {/* Main Steps */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        
        {/* Step-by-Step Breakdown */}
        <div className="space-y-6">
          
          {/* Step 1 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row gap-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] font-extrabold text-xl flex items-center justify-center shrink-0">
              01
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#FAFAF8] border border-[#E5E7EB] text-[11px] font-mono font-bold text-[#2563EB]">
                  MORNING UNLOCK
                </span>
                <span className="text-xs text-[#6B7280]">Daily at 06:00 AM IST</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827]">Receive Today's Mission Specification</h3>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                Log into your student dashboard at <code className="text-[#2563EB] font-bold">/dashboard</code> to read the task details, learning objectives, architectural requirements, and recommended documentation links for the day.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row gap-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] font-extrabold text-xl flex items-center justify-center shrink-0">
              02
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#FAFAF8] border border-[#E5E7EB] text-[11px] font-mono font-bold text-[#16A34A]">
                  CODE & BUILD
                </span>
                <span className="text-xs text-[#6B7280]">45 to 90 Minutes</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827]">Implement Local Solution</h3>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                Work on your local IDE (VS Code, Cursor, WebStorm). Build the feature, test state behavior, and push your code to your public GitHub repository with a clear commit message.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row gap-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] text-[#2563EB] font-extrabold text-xl flex items-center justify-center shrink-0">
              03
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#FAFAF8] border border-[#E5E7EB] text-[11px] font-mono font-bold text-[#0A66C2]">
                  PUBLIC PROOF
                </span>
                <span className="text-xs text-[#6B7280]">Before 11:59 PM IST</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827]">Submit Double Proof of Work</h3>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                Post a short breakdown on LinkedIn with a demo screenshot or video walkthrough, then submit both your GitHub repository URL and LinkedIn post link on <code className="text-[#2563EB] font-bold">/day/12</code> to lock in your daily streak.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs flex flex-col md:flex-row gap-6 items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#16A34A] font-extrabold text-xl flex items-center justify-center shrink-0">
              04
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#DCFCE7] text-[#16A34A] text-[11px] font-mono font-bold">
                  VERIFICATION
                </span>
                <span className="text-xs text-[#6B7280]">Day 60 Graduate Status</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827]">Unlock Verified Standing & Graduate Badge</h3>
              <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                Complete 60 days to earn your permanent verified graduate profile, shareable badge, and direct recruiter discovery status.
              </p>
            </div>
          </div>

        </div>

        {/* CTA Banner */}
        <div className="bg-[#111827] text-white rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold">Ready to Start Day 1?</h2>
          <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-lg mx-auto">
            No fees, no prerequisites. Select your track and join hundreds of college student builders today.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('/signin')}
              className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-all shadow-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      <Footer onNavigate={onNavigate} showCTA={false} />
    </div>
  );
};
