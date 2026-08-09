import React from 'react';
import { Camera, Edit3 } from 'lucide-react';
import { StudentProfile } from '../../types';

interface ProfileBannerProps {
  student: StudentProfile;
  onNavigate: (path: string) => void;
}

export const ProfileBanner: React.FC<ProfileBannerProps> = ({ student, onNavigate }) => {
  const defaultBannerGradient = (
    <div className="w-full h-full bg-gradient-to-r from-[#1E293B] via-[#2563EB] to-[#1E3A8A] relative overflow-hidden">
      {/* Subtle Geometric Overlay */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#3B82F6]/25 blur-xl" />
    </div>
  );

  return (
    <div className="relative mb-10 sm:mb-12">
      {/* Compact Banner Container */}
      <div className="w-full h-24 sm:h-28 rounded-2xl overflow-hidden border border-[#E5E7EB] shadow-2xs relative group">
        {student.bannerUrl ? (
          <img
            src={student.bannerUrl}
            alt={`${student.name} Banner`}
            className="w-full h-full object-cover"
          />
        ) : (
          defaultBannerGradient
        )}

        {/* Edit Media Overlay Button */}
        <button
          onClick={() => onNavigate('/profile/edit')}
          className="absolute top-2.5 right-2.5 px-2.5 py-1 bg-black/50 hover:bg-black/75 backdrop-blur-md text-white rounded-md text-[11px] font-bold transition-all opacity-90 sm:opacity-0 group-hover:opacity-100 flex items-center gap-1 cursor-pointer shadow-2xs"
          title="Change Banner Media"
        >
          <Camera className="w-3 h-3" />
          <span className="hidden sm:inline">Edit Banner</span>
        </button>
      </div>

      {/* Compact Overlapping Profile Avatar */}
      <div className="absolute -bottom-8 sm:-bottom-10 left-5 sm:left-6 flex items-end gap-3">
        <div className="relative group">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-white bg-white overflow-hidden shadow-md relative shrink-0">
            <img
              src={student.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
              alt={student.name}
              className="w-full h-full object-cover"
            />
          </div>

          <span
            className="absolute -bottom-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#16A34A] text-white border-2 border-white flex items-center justify-center text-[10px] font-bold shadow-md"
            title="Verified ABTalks Builder"
          >
            ✓
          </span>

          <button
            onClick={() => onNavigate('/profile/edit')}
            className="absolute inset-0 bg-black/40 text-white rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            title="Change Avatar"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

