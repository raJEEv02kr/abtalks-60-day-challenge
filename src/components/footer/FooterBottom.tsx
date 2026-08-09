import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const FooterBottom: React.FC = () => {
  return (
    <div className="pt-8 border-t border-[#E5E7EB] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
      {/* Copyright & Motto */}
      <div className="flex flex-wrap items-center gap-2 text-center md:text-left">
        <span className="font-semibold text-[#111827]">© 2026 ABTalks</span>
        <span>•</span>
        <span>Built one day at a time.</span>
        <span>•</span>
        <span className="text-[#16A34A] font-semibold flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          Verified Student Network
        </span>
      </div>

      {/* Subtle 60-Day Sequence Signature */}
      <div className="flex items-center gap-2 px-3 py-1 bg-white border border-[#E5E7EB] rounded-full text-[10px] font-mono font-semibold text-[#6B7280]">
        <span className="text-[#2563EB]">DAY 01</span>
        <span className="text-[#D1D5DB]">──────</span>
        <span className="text-[#16A34A]">DAY 30</span>
        <span className="text-[#D1D5DB]">──────</span>
        <span className="text-[#111827]">DAY 60</span>
      </div>
    </div>
  );
};
