import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, GitCommit, Linkedin, CheckCircle2, AlertCircle, ExternalLink, Clock, BookOpen, FileCode, CheckSquare, Send } from 'lucide-react';
import { ChallengeDay } from '../../types';
import { MOCK_CHALLENGE_DAYS } from '../../data/mockData';
import { Footer } from '../footer/Footer';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';

interface ChallengeDayPageProps {
  dayNumber?: number;
  onNavigate: (path: string) => void;
}

export const ChallengeDayPage: React.FC<ChallengeDayPageProps> = ({ dayNumber = 12, onNavigate }) => {
  const dayTask: ChallengeDay = MOCK_CHALLENGE_DAYS[dayNumber] || MOCK_CHALLENGE_DAYS[12];

  // State for proof form inputs
  const [githubUrl, setGithubUrl] = useState('https://github.com/aaravsharma-dev/abtalks-day12-kanban');
  const [linkedinUrl, setLinkedinUrl] = useState('https://linkedin.com/posts/aarav-day12-kanban-board');
  const [reflectionNotes, setReflectionNotes] = useState('');

  // State for checklist items
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: false,
    3: false
  });

  // Submission status
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const toggleCheck = (idx: number) => {
    setCheckedItems(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!githubUrl.trim()) {
      setFormError('GitHub Repository or Commit URL is required.');
      return;
    }
    if (!linkedinUrl.trim()) {
      setFormError('LinkedIn post proof URL is required.');
      return;
    }
    setFormError('');
    setIsSubmitted(true);
  };

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-24 md:pb-12 relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-10 -right-20" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Navigation Back */}
        <button
          onClick={() => onNavigate('/dashboard')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280] hover:text-[#111827] mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        {/* Task Header */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 sm:p-8 shadow-2xs mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#2563EB] text-white text-xs font-bold rounded-md uppercase tracking-wider">
                Day {dayTask.dayNumber} of 60
              </span>
              <span className="px-2.5 py-1 bg-[#FAFAF8] border border-[#E5E7EB] text-[#6B7280] text-xs font-medium rounded-md uppercase">
                {dayTask.track} Track
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280]">
              <Clock className="w-4 h-4 text-[#F59E0B]" />
              <span>Est. {dayTask.estimatedEffortMinutes} minutes</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight">
            {dayTask.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            {dayTask.fullDescription}
          </p>

          {/* Learning Objectives */}
          <div className="mt-6 pt-6 border-t border-[#FAFAF8]">
            <h3 className="text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-3">Core Learning Objectives</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {dayTask.learningObjectives.map((obj, i) => (
                <div key={i} className="p-3 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-xs text-[#111827] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0 mt-1.5" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Requirements & Resources */}
          <div className="lg:col-span-2 space-y-8">

            {/* Checklist Requirements */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-[#111827] flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-[#2563EB]" />
                  <span>Definition of Done</span>
                </h2>
                <span className="text-xs text-[#6B7280] font-medium">
                  {Object.values(checkedItems).filter(Boolean).length} of {dayTask.requirements.length} completed
                </span>
              </div>

              <div className="space-y-2.5">
                {dayTask.requirements.map((req, idx) => {
                  const isChecked = !!checkedItems[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all flex items-start gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-[#F0FDF4] border-[#16A34A]/30 text-[#111827]'
                          : 'bg-white border-[#E5E7EB] text-[#6B7280] hover:bg-[#FAFAF8]'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-colors ${
                        isChecked ? 'bg-[#16A34A] border-[#16A34A] text-white' : 'border-[#D1D5DB]'
                      }`}>
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <span className={isChecked ? 'line-through text-[#6B7280]' : ''}>{req}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Helpful Resources */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-2xs">
              <h2 className="text-base font-bold text-[#111827] flex items-center gap-2 mb-4">
                <BookOpen className="w-4 h-4 text-[#2563EB]" />
                <span>Reference Documentation & Guides</span>
              </h2>

              <div className="space-y-3">
                {dayTask.resources.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-[#FAFAF8] border border-[#E5E7EB] hover:border-[#2563EB]/40 rounded-lg flex items-center justify-between text-xs transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileCode className="w-4 h-4 text-[#2563EB]" />
                      <span className="font-semibold text-[#111827] group-hover:text-[#2563EB]">{res.title}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#2563EB]" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Proof of Work Submission Form */}
          <div className="space-y-6">
            
            {isSubmitted ? (
              /* Success State Card */
              <div className="bg-white border border-[#16A34A]/30 rounded-xl p-6 text-center shadow-md animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-[#16A34A] text-white flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-[#111827]">Day {dayTask.dayNumber} Complete!</h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  Your GitHub & LinkedIn proofs have been logged and verified on the public ledger.
                </p>

                <div className="my-6 p-4 bg-[#F0FDF4] border border-[#16A34A]/20 rounded-lg text-left text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Streak Updated:</span>
                    <strong className="text-[#16A34A]">12 Days Unbroken 🔥</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7280]">Challenge Progress:</span>
                    <strong className="text-[#111827]">20% Completed (12/60)</strong>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => onNavigate('/dashboard')}
                    className="w-full py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                  >
                    Return to Dashboard
                  </button>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="w-full py-2 bg-transparent text-[#6B7280] hover:text-[#111827] text-xs font-semibold cursor-pointer"
                  >
                    Edit Submission
                  </button>
                </div>
              </div>
            ) : (
              /* Submission Form */
              <form onSubmit={handleSubmit} className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-[#111827]">Submit Proof of Work</h2>
                  <span className="text-[10px] font-bold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded uppercase">
                    2 Links Required
                  </span>
                </div>

                {formError && (
                  <div className="mb-4 p-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg flex items-center gap-2 text-xs text-[#DC2626]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* GitHub Proof */}
                <div className="mb-4">
                  <label className="block text-xs font-bold text-[#111827] mb-1.5 flex items-center gap-1.5">
                    <GitCommit className="w-4 h-4 text-[#2563EB]" />
                    <span>GitHub Repository or Commit URL</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/username/repo"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-xs text-[#111827] focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                  <p className="text-[10px] text-[#6B7280] mt-1">Must be a public GitHub repository or commit link.</p>
                </div>

                {/* LinkedIn Proof */}
                <div className="mb-4">
                  <label className="block text-xs font-bold text-[#111827] mb-1.5 flex items-center gap-1.5">
                    <Linkedin className="w-4 h-4 text-[#2563EB]" />
                    <span>LinkedIn Post URL</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/posts/username-day12"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-xs text-[#111827] focus:outline-none focus:border-[#2563EB]"
                    required
                  />
                  <p className="text-[10px] text-[#6B7280] mt-1">Share a brief summary of what you built today.</p>
                </div>

                {/* Optional Reflection */}
                <div className="mb-6">
                  <label className="block text-xs font-bold text-[#111827] mb-1.5">
                    Daily Reflection / Learning Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Key architectural decisions, hurdles faced..."
                    value={reflectionNotes}
                    onChange={(e) => setReflectionNotes(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-xs text-[#111827] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-xs rounded-lg transition-colors shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Day {dayNumber} Work</span>
                </motion.button>
              </form>
            )}

          </div>

        </div>

      </div>

      <div className="mt-16">
        <Footer onNavigate={onNavigate} showCTA={false} />
      </div>
    </PageTransition>
  );
};
