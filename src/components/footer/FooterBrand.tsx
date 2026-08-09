import React from 'react';
import { GitCommit, Linkedin, CheckCircle2, RotateCw } from 'lucide-react';

export const FooterBrand: React.FC = () => {
  return (
    <div className="space-y-4 max-w-sm">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 bg-[#2563EB] text-white rounded-lg font-bold flex items-center justify-center text-sm shadow-2xs">
          AB
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-lg text-[#111827] tracking-tight leading-none">ABTalks</span>
          <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mt-0.5">
            Student Coding Platform
          </span>
        </div>
      </div>

      {/* Brand Description */}
      <p className="text-xs text-[#6B7280] leading-relaxed">
        ABTalks is a 60-day coding challenge built around consistent daily practice, public proof of work, and progress you can verify on GitHub and LinkedIn.
      </p>

      {/* Core ABTalks Loop Visual Signature */}
      <div className="pt-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] block mb-2">
          The Daily Loop
        </span>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg text-[11px] font-medium text-[#111827]">
          <span className="flex items-center gap-1 text-[#2563EB]">
            <GitCommit className="w-3 h-3" /> Commit
          </span>
          <span className="text-[#D1D5DB]">→</span>
          <span className="flex items-center gap-1 text-[#2563EB]">
            <Linkedin className="w-3 h-3" /> Post
          </span>
          <span className="text-[#D1D5DB]">→</span>
          <span className="flex items-center gap-1 text-[#16A34A]">
            <CheckCircle2 className="w-3 h-3" /> Verify
          </span>
          <span className="text-[#D1D5DB]">→</span>
          <span className="text-[#6B7280]">
            <RotateCw className="w-3 h-3" /> Repeat
          </span>
        </div>
      </div>
    </div>
  );
};
