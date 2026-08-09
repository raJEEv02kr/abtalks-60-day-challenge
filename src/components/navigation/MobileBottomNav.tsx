import React, { useState, useEffect } from 'react';
import { Home, LayoutDashboard, Calendar, User, LogIn, Sparkles } from 'lucide-react';
import { getAuthState } from '../../lib/authStorage';

interface MobileBottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentPath, onNavigate }) => {
  const [authState, setAuthState] = useState(() => getAuthState());

  useEffect(() => {
    const handleAuthUpdate = () => {
      setAuthState(getAuthState());
    };
    window.addEventListener('abtalks-auth-updated', handleAuthUpdate);
    return () => window.removeEventListener('abtalks-auth-updated', handleAuthUpdate);
  }, []);

  const isAuthenticated = authState.isAuthenticated;

  if (!isAuthenticated) {
    // Public bottom nav for unauthenticated visitors
    return (
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] px-3 py-1.5 shadow-lg">
        <div className="grid grid-cols-3 gap-1 max-w-xs mx-auto">
          <button
            onClick={() => onNavigate('/')}
            className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              currentPath === '/'
                ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
                : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">Home</span>
          </button>

          <button
            onClick={() => onNavigate('/challenge')}
            className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              currentPath === '/challenge'
                ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
                : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">Curriculum</span>
          </button>

          <button
            onClick={() => onNavigate('/signin')}
            className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
              currentPath === '/signin'
                ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
                : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
            }`}
          >
            <LogIn className="w-5 h-5 text-[#2563EB]" />
            <span className="text-[10px] font-semibold mt-0.5">Sign In</span>
          </button>
        </div>
      </div>
    );
  }

  // Student bottom nav when authenticated
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] px-3 py-1.5 shadow-lg">
      <div className="grid grid-cols-4 gap-1 max-w-xs mx-auto">
        <button
          onClick={() => onNavigate('/')}
          className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
            currentPath === '/'
              ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
              : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Home</span>
        </button>

        <button
          onClick={() => onNavigate('/dashboard')}
          className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
            currentPath === '/dashboard'
              ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
              : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Dashboard</span>
        </button>

        <button
          onClick={() => onNavigate('/today')}
          className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
            currentPath === '/today' || currentPath.startsWith('/day/')
              ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
              : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
          }`}
        >
          <div className="relative">
            <Calendar className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#2563EB] rounded-full animate-pulse" />
          </div>
          <span className="text-[10px] font-semibold mt-0.5">Today</span>
        </button>

        <button
          onClick={() => onNavigate('/profile')}
          className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all cursor-pointer ${
            currentPath.startsWith('/profile')
              ? 'text-[#2563EB] bg-[#EFF6FF] font-bold'
              : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#FAFAF8]'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Profile</span>
        </button>
      </div>
    </div>
  );
};
