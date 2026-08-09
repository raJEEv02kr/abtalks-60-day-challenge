import React, { useState } from 'react';
import { X, ArrowRight, ShieldCheck, CheckCircle2, UserCheck, Flame, Lock } from 'lucide-react';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [email, setEmail] = useState('');

  if (!isOpen) return null;

  const handleSimulatedSubmit = (e: React.FormEvent, targetPath: string = '/dashboard') => {
    e.preventDefault();
    onClose();
    onNavigate(targetPath);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6B7280] hover:text-[#111827] p-1.5 rounded-lg hover:bg-[#FAFAF8] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EFF6FF] text-[#2563EB] text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Student Portal</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#111827] tracking-tight">
            Welcome to ABTalks
          </h2>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            Enter your college email or choose a simulated demo profile to explore the 60-day challenge.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={(e) => handleSimulatedSubmit(e, '/dashboard')} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1">
              College Email Address
            </label>
            <input
              type="email"
              placeholder="student@iitb.ac.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold rounded-lg text-sm transition-all shadow-2xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue to Student Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="relative flex items-center justify-center my-2">
          <div className="border-t border-[#E5E7EB] w-full" />
          <span className="bg-white px-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider absolute">
            Or Choose Demo Profile
          </span>
        </div>

        {/* Quick Demo Student Selector */}
        <div className="space-y-2.5">
          <button
            onClick={(e) => handleSimulatedSubmit(e, '/dashboard')}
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
                  Aarav Sharma (11-Day Streak)
                </span>
                <span className="text-[10px] text-[#6B7280]">
                  IIT Bombay • Fullstack Web Track
                </span>
              </div>
            </div>
            <div className="px-2 py-1 bg-[#111827] text-white rounded-md text-[10px] font-bold flex items-center gap-1 shrink-0">
              <Flame className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
              Day 12
            </div>
          </button>

          <button
            onClick={(e) => handleSimulatedSubmit(e, '/profile')}
            className="w-full p-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] hover:border-[#2563EB] rounded-xl text-left transition-all flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#EFF6FF] text-[#2563EB] font-bold text-xs flex items-center justify-center border border-[#2563EB]/20">
                AS
              </div>
              <div>
                <span className="text-xs font-bold text-[#111827] block group-hover:text-[#2563EB] transition-colors">
                  View Student Profile directly
                </span>
                <span className="text-[10px] text-[#6B7280]">
                  Public proof, build history, & achievements
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <p className="text-[10px] text-[#9CA3AF] text-center pt-1">
          Simulated demo environment for ABTalks Hackathon evaluation.
        </p>
      </div>
    </div>
  );
};
