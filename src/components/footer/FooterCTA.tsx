import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, CheckCircle2, LayoutDashboard } from 'lucide-react';
import { getAuthState } from '../../lib/authStorage';

interface FooterCTAProps {
  onNavigate: (path: string) => void;
}

export const FooterCTA: React.FC<FooterCTAProps> = ({ onNavigate }) => {
  const [authState, setAuthState] = useState(() => getAuthState());

  useEffect(() => {
    const handleAuthUpdate = () => {
      setAuthState(getAuthState());
    };
    window.addEventListener('abtalks-auth-updated', handleAuthUpdate);
    return () => window.removeEventListener('abtalks-auth-updated', handleAuthUpdate);
  }, []);

  const isAuthenticated = authState.isAuthenticated;

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-10 shadow-2xs relative overflow-hidden mb-12">
      {/* Visual Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#16A34A] to-[#2563EB]" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FAFAF8] border border-[#E5E7EB] text-xs font-bold text-[#2563EB] mb-3">
            <Flame className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
            <span>Batch 14 • 60-Day Challenge</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
            Your next build starts today.
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-[#6B7280] leading-relaxed">
            Choose a track, build every day, and make your engineering progress visible to recruiters and peers alike.
          </p>

          <div className="mt-4 flex items-center gap-4 text-xs text-[#6B7280]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
              No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
              Open to all college students
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center gap-3 shrink-0">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => onNavigate('/dashboard')}
                className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold rounded-lg text-xs sm:text-sm transition-all shadow-2xs flex items-center justify-center gap-2 group cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Go to Student Dashboard</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <button
                onClick={() => onNavigate('/today')}
                className="px-5 py-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] text-[#111827] font-semibold rounded-lg text-xs sm:text-sm transition-colors text-center cursor-pointer"
              >
                Continue Day 12
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onNavigate('/signin')}
                className="px-6 py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold rounded-lg text-xs sm:text-sm transition-all shadow-2xs flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Start 60-Day Challenge</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <button
                onClick={() => onNavigate('/day/12')}
                className="px-5 py-3 bg-[#FAFAF8] hover:bg-white border border-[#E5E7EB] text-[#111827] font-semibold rounded-lg text-xs sm:text-sm transition-colors text-center cursor-pointer"
              >
                Explore Today's Task
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
