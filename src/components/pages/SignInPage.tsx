import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, Flame, CheckCircle2, Lock, Sparkles, UserCheck } from 'lucide-react';
import { Footer } from '../footer/Footer';
import { loginStudent } from '../../lib/authStorage';
import { PageTransition } from '../ui/PageTransition';
import { AtmosphericGlow } from '../ui/AtmosphericGlow';

interface SignInPageProps {
  onNavigate: (path: string) => void;
}

export const SignInPage: React.FC<SignInPageProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSimulatedLogin = (e?: React.FormEvent, targetPath = '/dashboard') => {
    if (e) e.preventDefault();
    setIsLoading(true);
    loginStudent(email || 'aarav.sharma@iitb.ac.in');
    setTimeout(() => {
      setIsLoading(false);
      onNavigate(targetPath);
    }, 400);
  };

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] flex flex-col justify-between relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-10 left-1/2 -translate-x-1/2" />
      {/* Main Container */}
      <div className="max-w-md w-full mx-auto px-4 py-12 sm:py-16 flex-1 flex flex-col justify-center">
        
        {/* Top Header Identity */}
        <div className="text-center space-y-3 mb-8">
          <div
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-[#2563EB] text-white rounded-xl font-bold flex items-center justify-center text-base shadow-2xs group-hover:bg-[#1D4ED8] transition-colors">
              AB
            </div>
            <span className="font-extrabold text-2xl text-[#111827] tracking-tight">ABTalks</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-xs font-bold border border-[#2563EB]/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Student Portal Access</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
            Sign in to your 60-Day Journey
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed max-w-sm mx-auto">
            Access your daily tasks, submit GitHub commits, track your streak, and view your verified standing.
          </p>
        </div>

        {/* Main Sign In Card */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
          
          {/* Fast Google Simulated Login CTA */}
          <button
            onClick={(e) => handleSimulatedLogin(e, '/dashboard')}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-white hover:bg-[#FAFAF8] border border-[#E5E7EB] hover:border-[#2563EB] rounded-xl text-xs font-bold text-[#111827] transition-all shadow-2xs flex items-center justify-center gap-3 cursor-pointer group"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{isLoading ? 'Signing in...' : 'Continue with Google (Simulated)'}</span>
          </button>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-[#E5E7EB] w-full" />
            <span className="bg-white px-3 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider absolute">
              Or College Email
            </span>
          </div>

          {/* College Email Form */}
          <form onSubmit={(e) => handleSimulatedLogin(e, '/dashboard')} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                Institute Email Address
              </label>
              <input
                type="email"
                required
                placeholder="student@iitb.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isLoading ? 'Entering Student Portal...' : 'Continue to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Student Profiles */}
          <div className="pt-2 border-t border-[#E5E7EB] space-y-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] block">
              Quick Evaluator Demo Access
            </span>

            <button
              onClick={() => handleSimulatedLogin(undefined, '/dashboard')}
              className="w-full p-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] hover:border-[#2563EB] rounded-xl text-left transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                  alt="Aarav"
                  className="w-8 h-8 rounded-full object-cover border border-[#E5E7EB]"
                />
                <div>
                  <span className="text-xs font-bold text-[#111827] block group-hover:text-[#2563EB] transition-colors">
                    Aarav Sharma (IIT Bombay)
                  </span>
                  <span className="text-[10px] text-[#6B7280]">
                    Active 11-Day Streak • Day 12 Today
                  </span>
                </div>
              </div>
              <div className="px-2 py-0.5 bg-[#111827] text-white rounded text-[10px] font-bold flex items-center gap-1 shrink-0">
                <Flame className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                Day 12
              </div>
            </button>

            <button
              onClick={() => handleSimulatedLogin(undefined, '/profile')}
              className="w-full p-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] hover:border-[#2563EB] rounded-xl text-left transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EFF6FF] text-[#2563EB] font-bold text-xs flex items-center justify-center border border-[#2563EB]/20">
                  AS
                </div>
                <div>
                  <span className="text-xs font-bold text-[#111827] block group-hover:text-[#2563EB] transition-colors">
                    Direct Public Profile View
                  </span>
                  <span className="text-[10px] text-[#6B7280]">
                    Proof of Work ledger, history, & badges
                  </span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="bg-[#EFF6FF] border border-[#2563EB]/15 rounded-xl p-3 text-center text-[11px] text-[#2563EB] leading-tight">
            ⚡ <strong>Evaluator Note:</strong> Simulated authentication mode is active. No real password or OAuth setup required.
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center pt-6">
          <button
            onClick={() => onNavigate('/')}
            className="text-xs font-semibold text-[#6B7280] hover:text-[#111827] transition-colors cursor-pointer"
          >
            ← Return to ABTalks Homepage
          </button>
        </div>
      </div>

      {/* Page Footer */}
      <Footer onNavigate={onNavigate} showCTA={false} />
    </PageTransition>
  );
};
