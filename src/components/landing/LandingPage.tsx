import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  GitCommit,
  Linkedin,
  ShieldCheck,
  Flame,
  Trophy,
  Code2,
  Sparkles,
  Layers,
  Users,
  Calendar,
  CheckSquare,
  Award,
  ChevronRight,
  Zap,
  LayoutDashboard,
} from 'lucide-react';
import { Footer } from '../footer/Footer';
import { getAuthState } from '../../lib/authStorage';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';
import { CursorSpotlight } from '../ui/CursorSpotlight';
import { PageTransition } from '../ui/PageTransition';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const [authState, setAuthState] = useState(() => getAuthState());
  const animatedStreak = useAnimatedCounter(11, 700);

  useEffect(() => {
    const handleAuthUpdate = () => {
      setAuthState(getAuthState());
    };
    window.addEventListener('abtalks-auth-updated', handleAuthUpdate);
    return () => window.removeEventListener('abtalks-auth-updated', handleAuthUpdate);
  }, []);

  const isAuthenticated = authState.isAuthenticated;

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-20 md:pb-12 relative overflow-hidden">
      {/* Desktop Cursor-responsive light */}
      <CursorSpotlight />

      {/* ATMOSPHERIC BLUE LIGHT SOURCES */}
      <AtmosphericGlow size="xl" intensity="subtle" className="-top-32 left-1/2 -translate-x-1/2" />
      <AtmosphericGlow size="lg" intensity="subtle" className="top-[35%] -left-20" />

      {/* HERO SECTION */}
      <section className="relative pt-12 sm:pt-18 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#E5E7EB]">
        
        {/* Staged Entrance Motion Sequence */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto text-center space-y-6 relative z-10"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#E5E7EB] text-xs font-bold text-[#2563EB] shadow-2xs"
          >
            <Flame className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
            <span>
              {isAuthenticated
                ? 'STUDENT PORTAL ACTIVE • AARAV SHARMA (DAY 12 TODAY)'
                : '60-DAY STUDENT CODING CHALLENGE • BATCH 14 ACTIVE'}
            </span>
          </motion.div>

          {/* Headline Reveal */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] leading-[1.1] text-balance"
          >
            Build something every day.
          </motion.h1>

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-[#6B7280] leading-relaxed max-w-2xl mx-auto text-balance font-normal"
          >
            Choose a track, ship daily, and turn consistent work into visible proof of what you can build on GitHub and LinkedIn.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            {isAuthenticated ? (
              <>
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('/dashboard')}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Go to Student Dashboard</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('/today')}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] font-semibold rounded-xl text-sm transition-all hover:border-[#CBD5E1] flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                >
                  <Calendar className="w-4 h-4 text-[#2563EB]" />
                  <span>Continue Today's Mission (Day 12)</span>
                </motion.button>
              </>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('/signin')}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Start the Challenge</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('/how-it-works')}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] font-semibold rounded-xl text-sm transition-all hover:border-[#CBD5E1] flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
                >
                  <span>See How It Works</span>
                </motion.button>
              </>
            )}
          </motion.div>

          {/* Value Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#6B7280]"
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>100% Free for College Students</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>Public Proof Ledger</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>Verifiable Graduate Badge</span>
            </div>
          </motion.div>
        </motion.div>

        {/* HERO VISUAL: 60-Day Product Interactive Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 max-w-4xl mx-auto bg-white/95 backdrop-blur-sm border border-[#E5E7EB] rounded-2xl p-5 sm:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden z-10"
        >
          <AtmosphericGlow size="sm" intensity="subtle" className="top-0 right-0" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white font-bold flex items-center justify-center text-sm shadow-2xs">
                AB
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#111827]">Student Challenge Trail</span>
                  <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold rounded-full">
                    Active Cohort
                  </span>
                </div>
                <span className="text-xs text-[#6B7280]">Day 12 of 60 • Fullstack Web Track</span>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="px-3 py-1.5 bg-[#111827] text-white rounded-lg text-xs font-bold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                <span>{animatedStreak} Day Streak</span>
              </div>

              <button
                onClick={() => onNavigate('/profile')}
                className="px-3 py-1.5 bg-[#FAFAF8] border border-[#E5E7EB] hover:bg-white text-[#111827] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                View Profile
              </button>
            </div>
          </div>

          {/* Interactive 60-Day Visual Mini Trail */}
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#111827]">
              <span>60-Day Progression Trail</span>
              <span className="text-[#2563EB]">18.3% Completed</span>
            </div>

            <div className="grid grid-cols-10 sm:grid-cols-20 gap-1.5">
              {Array.from({ length: 20 }).map((_, idx) => {
                const day = idx + 1;
                const isCompleted = day <= 11;
                const isToday = day === 12;

                return (
                  <button
                    key={day}
                    onClick={() => onNavigate(`/day/${day}`)}
                    title={`Day ${day}: ${isCompleted ? 'Completed Build' : isToday ? 'Today\'s Mission' : 'Upcoming'}`}
                    className={`aspect-square rounded-md text-[10px] font-mono font-bold flex items-center justify-center transition-all cursor-pointer ${
                      isCompleted
                        ? 'bg-[#16A34A] text-white hover:scale-105'
                        : isToday
                        ? 'bg-[#EFF6FF] text-[#2563EB] border-2 border-[#2563EB] ring-2 ring-[#2563EB]/20 hover:scale-105'
                        : 'bg-[#FAFAF8] text-[#9CA3AF] border border-[#E5E7EB] hover:border-[#CBD5E1]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between text-xs text-[#6B7280]">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-[#16A34A]" /> Verified Build
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded bg-[#EFF6FF] border border-[#2563EB]" /> Today's Mission
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#9CA3AF]">
                Days 21-60 Unlocks as you advance
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TRUST & CLARITY SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#E5E7EB]"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">What is ABTalks</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] mt-1">
            Built Around Public Proof, Not Passive Tutorials
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            Most coding challenges end with a PDF certificate nobody checks. ABTalks requires daily commits and public post reflections, creating an unshakeable proof-of-work record recruiters can verify.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs hover:border-[#2563EB]/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">60 Focused Missions</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Carefully structured daily tasks ranging from state managers to API proxies and backend authentication systems.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs hover:border-[#16A34A]/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold">
              <GitCommit className="w-5 h-5 text-[#16A34A]" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">GitHub Repository Commit</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Every completed task links directly to a public code commit. Build a vibrant green contribution graph.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs hover:border-[#0A66C2]/30 transition-all space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold">
              <Linkedin className="w-5 h-5 text-[#0A66C2]" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">LinkedIn Breakdown</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Document your architectural decisions and learnings publicly to build recruiter visibility and engineering authority.
            </p>
          </div>
        </div>
      </motion.section>

      {/* HOW IT WORKS SECTION */}
      <motion.section
        id="how-it-works"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#E5E7EB]"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Simple 4-Step Loop</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] mt-1">
            How the 60-Day Challenge Works
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B7280]">
            A structured daily rhythm designed to fit alongside your college coursework.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Step 01 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 relative shadow-2xs hover:border-[#2563EB]/40 transition-all">
            <span className="text-4xl font-extrabold text-[#F3F4F6] absolute top-4 right-4">01</span>
            <div className="w-9 h-9 rounded-xl bg-[#2563EB]/10 text-[#2563EB] font-bold text-xs flex items-center justify-center mb-4">
              Track
            </div>
            <h3 className="font-bold text-base text-[#111827]">Choose Your Track</h3>
            <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
              Select Fullstack, Frontend, Backend, or AI Engineering based on your career trajectory.
            </p>
          </div>

          {/* Step 02 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 relative shadow-2xs hover:border-[#2563EB]/40 transition-all">
            <span className="text-4xl font-extrabold text-[#F3F4F6] absolute top-4 right-4">02</span>
            <div className="w-9 h-9 rounded-xl bg-[#2563EB]/10 text-[#2563EB] font-bold text-xs flex items-center justify-center mb-4">
              Build
            </div>
            <h3 className="font-bold text-base text-[#111827]">Daily 45-90 Min Task</h3>
            <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
              Receive a concrete engineering problem every morning. Code, debug, and test locally.
            </p>
          </div>

          {/* Step 03 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 relative shadow-2xs hover:border-[#16A34A]/40 transition-all">
            <span className="text-4xl font-extrabold text-[#F3F4F6] absolute top-4 right-4">03</span>
            <div className="w-9 h-9 rounded-xl bg-[#16A34A]/10 text-[#16A34A] font-bold text-xs flex items-center justify-center mb-4">
              Prove
            </div>
            <h3 className="font-bold text-base text-[#111827]">Submit Public Proof</h3>
            <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
              Provide your GitHub repository link and LinkedIn post URL before midnight to extend your streak.
            </p>
          </div>

          {/* Step 04 */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 relative shadow-2xs hover:border-[#F59E0B]/40 transition-all">
            <span className="text-4xl font-extrabold text-[#F3F4F6] absolute top-4 right-4">04</span>
            <div className="w-9 h-9 rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] font-bold text-xs flex items-center justify-center mb-4">
              Graduate
            </div>
            <h3 className="font-bold text-base text-[#111827]">Verified Graduate</h3>
            <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
              Finish 60 days to unlock your verified ABTalks Graduate Badge and cohort leaderboard status.
            </p>
          </div>
        </div>
      </motion.section>

      {/* PROOF OF WORK SECTION */}
      <motion.section
        id="proof-of-work"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#E5E7EB]"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">Double Verification</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] mt-1">
            How ABTalks Verifies Your Code
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B7280]">
            Proof of work means every completed day has two public receipts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4 hover:border-[#2563EB]/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FAFAF8] border border-[#E5E7EB] flex items-center justify-center">
                <GitCommit className="w-5 h-5 text-[#2563EB]" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#16A34A] bg-[#DCFCE7] px-2 py-0.5 rounded-full">
                CODE PROOF
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#111827]">GitHub Repository & Commit</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Verify your code implementation, commit history, and code cleanliness. Build a real portfolio of 60 open repositories.
            </p>
            <div className="p-3 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs font-mono text-[#374151] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
              <span className="truncate">github.com/aaravsharma-dev/day12-kanban</span>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs space-y-4 hover:border-[#0A66C2]/40 transition-all">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#FAFAF8] border border-[#E5E7EB] flex items-center justify-center">
                <Linkedin className="w-5 h-5 text-[#0A66C2]" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-full">
                BRAND PROOF
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#111827]">LinkedIn Learning Reflection</h3>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Explain your architectural choices, challenges overcome, and technical takeaways to prove deep conceptual understanding.
            </p>
            <div className="p-3 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs font-mono text-[#374151] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0A66C2]" />
              <span className="truncate">linkedin.com/posts/aarav-day12-kanban-state</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* STUDENT JOURNEY TIMELINE */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#E5E7EB]"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">The Transformation</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] mt-1">
            Your 60-Day Student Milestones
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B7280]">
            From your first baseline repo to a complete production portfolio.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {[
            { day: 'Day 01', title: 'First Build', desc: 'Environment setup & portfolio README repo.' },
            { day: 'Day 07', title: '7-Day Streak', desc: 'Unbroken daily rhythm established.' },
            { day: 'Day 15', title: '15 Public Builds', desc: 'State managers, API proxies, & async UI.' },
            { day: 'Day 30', title: 'Halfway Hero', desc: 'Fullstack backend integration milestone.' },
            { day: 'Day 45', title: 'Advanced Systems', desc: 'Realtime WebSockets & cache layers.' },
            { day: 'Day 60', title: 'Verified Graduate', desc: '60 repositories & recruiter visibility.' },
          ].map((m, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E5E7EB] rounded-xl p-4 text-left space-y-2 shadow-2xs hover:border-[#2563EB]/40 transition-all"
            >
              <span className="text-[10px] font-mono font-bold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded">
                {m.day}
              </span>
              <h4 className="text-xs font-extrabold text-[#111827]">{m.title}</h4>
              <p className="text-[11px] text-[#6B7280] leading-normal">{m.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* TANGIBLE BENEFITS / OUTCOMES */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#E5E7EB]"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#16A34A]">Measurable Results</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] mt-1">
            What You Gain in 60 Days
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center space-y-2 shadow-2xs hover:border-[#2563EB]/30 transition-all">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#2563EB]">60</div>
            <h3 className="font-bold text-sm text-[#111827]">Production Repositories</h3>
            <p className="text-xs text-[#6B7280]">
              A complete GitHub contribution history showing real problem-solving.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center space-y-2 shadow-2xs hover:border-[#16A34A]/30 transition-all">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#16A34A]">100%</div>
            <h3 className="font-bold text-sm text-[#111827]">Engineering Discipline</h3>
            <p className="text-xs text-[#6B7280]">
              Eliminate tutorial hell and establish a daily habit of shipping code.
            </p>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 text-center space-y-2 shadow-2xs hover:border-[#111827]/30 transition-all">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#111827]">1,240+</div>
            <h3 className="font-bold text-sm text-[#111827]">College Peer Network</h3>
            <p className="text-xs text-[#6B7280]">
              Connect with ambitious student builders across top institutes in India.
            </p>
          </div>
        </div>
      </motion.section>

      {/* FINAL CTA & FOOTER WITH ATMOSPHERIC LIGHT */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="ambient-blue-light animate-ambient-light w-[600px] h-[600px] bottom-10 left-1/2 -translate-x-1/2 opacity-70"
        />
        <Footer onNavigate={onNavigate} showCTA={true} />
      </div>
    </PageTransition>
  );
};

