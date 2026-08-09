import React from 'react';
import { AlertTriangle, Home, LayoutDashboard, ArrowRight } from 'lucide-react';
import { Footer } from '../footer/Footer';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
  message?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigate,
  message = "The challenge day or page you requested does not exist or has moved.",
}) => {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111827] flex flex-col justify-between">
      <div className="max-w-md w-full mx-auto px-4 py-16 sm:py-24 text-center space-y-6 flex-1 flex flex-col justify-center">
        
        <div className="w-16 h-16 rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] flex items-center justify-center mx-auto shadow-2xs">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-[#DC2626] bg-[#FEE2E2] px-3 py-1 rounded-full">
            404 • ROUTE NOT FOUND
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight">
            Page or Mission Not Found
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed max-w-sm mx-auto">
            {message}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('/dashboard')}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-xs transition-all shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Go to Dashboard</span>
          </button>

          <button
            onClick={() => onNavigate('/')}
            className="w-full sm:w-auto px-5 py-2.5 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] font-semibold rounded-xl text-xs transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#6B7280]" />
            <span>Return to Home</span>
          </button>
        </div>

      </div>

      <Footer onNavigate={onNavigate} showCTA={false} />
    </div>
  );
};
