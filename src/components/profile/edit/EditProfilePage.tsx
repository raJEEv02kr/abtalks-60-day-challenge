import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Camera,
  Trash2,
  Plus,
  X,
  Save,
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  Code2,
  Sparkles,
  Globe,
  User,
  ShieldAlert,
} from 'lucide-react';
import { StudentProfile, ChallengeTrack } from '../../../types';
import { getStudentProfile, saveStudentProfile } from '../../../lib/studentStorage';
import { Footer } from '../../footer/Footer';
import { PageTransition } from '../../ui/PageTransition';
import { AtmosphericGlow } from '../../ui/AtmosphericGlow';

interface EditProfilePageProps {
  onNavigate: (path: string) => void;
}

export const EditProfilePage: React.FC<EditProfilePageProps> = ({ onNavigate }) => {
  const [profile, setProfile] = useState<StudentProfile>(() => getStudentProfile());
  const [initialProfile, setInitialProfile] = useState<StudentProfile>(() => getStudentProfile());

  // Input states for tag managers
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  // Validation & feedback state
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  // Check if form has been modified
  const isDirty = JSON.stringify(profile) !== JSON.stringify(initialProfile);

  // File upload handler with validation
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'avatar' | 'banner'
  ) => {
    setMediaError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 5MB)
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setMediaError(`The selected ${type} image exceeds 5 MB. Please select a smaller image file.`);
      return;
    }

    // Validate format
    const validFormats = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!validFormats.includes(file.type)) {
      setMediaError('Invalid format. Please upload a JPG, PNG, WEBP, or GIF image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (type === 'avatar') {
        setProfile((prev) => ({ ...prev, avatarUrl: result }));
      } else {
        setProfile((prev) => ({ ...prev, bannerUrl: result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveMedia = (type: 'avatar' | 'banner') => {
    if (type === 'avatar') {
      setProfile((prev) => ({
        ...prev,
        avatarUrl:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      }));
    } else {
      setProfile((prev) => ({ ...prev, bannerUrl: '' }));
    }
  };

  // Tag manager for Skills
  const handleAddSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = skillInput.trim();
    if (!trimmed) return;

    if (profile.skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setFormError(`Skill "${trimmed}" is already added.`);
      setTimeout(() => setFormError(null), 3000);
      return;
    }

    setProfile((prev) => ({
      ...prev,
      skills: [...prev.skills, trimmed],
    }));
    setSkillInput('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  // Tag manager for Interests
  const handleAddInterest = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = interestInput.trim();
    if (!trimmed) return;

    if (profile.interests.some((i) => i.toLowerCase() === trimmed.toLowerCase())) {
      setFormError(`Interest "${trimmed}" is already listed.`);
      setTimeout(() => setFormError(null), 3000);
      return;
    }

    setProfile((prev) => ({
      ...prev,
      interests: [...prev.interests, trimmed],
    }));
    setInterestInput('');
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.filter((i) => i !== interestToRemove),
    }));
  };

  // Form submit handler
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
    if (!profile.name || profile.name.trim().length === 0) {
      setFormError('Full Name is required.');
      return;
    }

    if (!profile.username || profile.username.trim().length === 0) {
      setFormError('Username is required.');
      return;
    }

    if (profile.username.includes(' ')) {
      setFormError('Username cannot contain spaces.');
      return;
    }

    if (profile.bio && profile.bio.length > 180) {
      setFormError('Bio cannot exceed 180 characters.');
      return;
    }

    // Save profile to local storage & trigger update
    saveStudentProfile(profile);
    setIsSaved(true);

    setTimeout(() => {
      onNavigate('/profile');
    }, 600);
  };

  const handleCancel = () => {
    if (isDirty) {
      setShowCancelConfirm(true);
    } else {
      onNavigate('/profile');
    }
  };

  return (
    <PageTransition className="min-h-screen bg-[#FAFAF8] text-[#111827] pb-16 relative overflow-hidden">
      <AtmosphericGlow size="lg" intensity="subtle" className="top-10 -right-20" />
      
      {/* Top Header */}
      <div className="bg-white border-b border-[#E5E7EB] sticky top-0 z-30 shadow-2xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleCancel}
              className="p-2 bg-[#FAFAF8] hover:bg-[#E5E7EB] border border-[#E5E7EB] rounded-xl text-[#111827] transition-colors cursor-pointer"
              title="Back to Profile"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div>
              <h1 className="text-lg font-extrabold text-[#111827] tracking-tight">
                Edit Developer Profile
              </h1>
              <p className="text-xs text-[#6B7280]">
                Keep your 60-day challenge identity up to date.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaved ? 'Saved!' : 'Save Changes'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Form Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Unsaved Changes Confirmation Modal / Alert */}
        {showCancelConfirm && (
          <div className="bg-[#FEF2F2] border border-[#FCA5A5] rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-[#991B1B]">You have unsaved changes</h4>
                <p className="text-xs text-[#7F1D1D]">Are you sure you want to discard your edits?</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setShowCancelConfirm(false)}
                className="px-3 py-1.5 bg-white border border-[#FCA5A5] text-[#991B1B] font-bold text-xs rounded-lg"
              >
                Keep Editing
              </button>

              <button
                onClick={() => onNavigate('/profile')}
                className="px-3 py-1.5 bg-[#DC2626] text-white font-bold text-xs rounded-lg"
              >
                Discard Changes
              </button>
            </div>
          </div>
        )}

        {/* Form Error Toast */}
        {formError && (
          <div className="bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-xs font-bold p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#DC2626]" />
              <span>{formError}</span>
            </div>
            <button onClick={() => setFormError(null)}>
              <X className="w-4 h-4 text-[#991B1B]" />
            </button>
          </div>
        )}

        {/* Media Upload Error */}
        {mediaError && (
          <div className="bg-[#FEF2F2] border border-[#FCA5A5] text-[#991B1B] text-xs font-bold p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#DC2626]" />
              <span>{mediaError}</span>
            </div>
            <button onClick={() => setMediaError(null)}>
              <X className="w-4 h-4 text-[#991B1B]" />
            </button>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-8">
          
          {/* SECTION 1: PROFILE MEDIA */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-[#111827]">1. Profile Media & Graphics</h3>
              <p className="text-xs text-[#6B7280]">
                Customize your profile avatar and banner image. (Max file size 5 MB).
              </p>
            </div>

            {/* Banner Editor */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider">
                Profile Banner Image
              </label>

              <div className="w-full h-32 sm:h-40 rounded-xl overflow-hidden border border-[#E5E7EB] bg-[#1E293B] relative group">
                {profile.bannerUrl ? (
                  <img src={profile.bannerUrl} alt="Banner Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-[#1E293B] via-[#2563EB] to-[#1E3A8A] flex items-center justify-center text-white/50 text-xs font-bold">
                    Default Gradient Banner Active
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="px-4 py-2 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] text-xs font-bold rounded-xl shadow-2xs cursor-pointer inline-flex items-center gap-1.5 transition-colors">
                  <Camera className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Upload Custom Banner</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'banner')}
                    className="hidden"
                  />
                </label>

                {profile.bannerUrl && (
                  <button
                    type="button"
                    onClick={() => handleRemoveMedia('banner')}
                    className="px-3 py-2 bg-[#FEF2F2] border border-[#FCA5A5] text-[#DC2626] text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Reset Banner</span>
                  </button>
                )}
              </div>
            </div>

            <div className="border-t border-[#E5E7EB]" />

            {/* Avatar Editor */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider">
                Profile Avatar Picture
              </label>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl border-2 border-[#E5E7EB] bg-white overflow-hidden shadow-2xs shrink-0">
                  <img
                    src={profile.avatarUrl}
                    alt="Avatar Preview"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="px-3.5 py-2 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] text-xs font-bold rounded-xl shadow-2xs cursor-pointer inline-flex items-center gap-1.5 transition-colors">
                      <Camera className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Change Picture</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, 'avatar')}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => handleRemoveMedia('avatar')}
                      className="px-3 py-2 bg-[#FAFAF8] border border-[#E5E7EB] hover:bg-white text-[#6B7280] text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-[#6B7280]">
                    Square format recommended. PNG or JPG under 5 MB.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* SECTION 2: BASIC INFORMATION */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-[#111827]">2. Identity & Basic Info</h3>
              <p className="text-xs text-[#6B7280]">
                Your primary display details shown across the ABTalks platform.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Username <span className="text-[#DC2626]">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-xs font-bold text-[#9CA3AF]">@</span>
                  <input
                    type="text"
                    required
                    placeholder="aarav_builds"
                    value={profile.username}
                    onChange={(e) => setProfile({ ...profile, username: e.target.value.replace(/\s+/g, '') })}
                    className="w-full pl-8 pr-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all font-semibold font-mono"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Headline
                </label>
                <span className="text-[10px] text-[#6B7280]">
                  {(profile.headline || '').length} / 80
                </span>
              </div>
              <input
                type="text"
                maxLength={80}
                placeholder="Full Stack Developer | Building web products"
                value={profile.headline || ''}
                onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                Active Coding Track
              </label>
              <select
                value={profile.track}
                onChange={(e) => setProfile({ ...profile, track: e.target.value as ChallengeTrack })}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all font-semibold cursor-pointer"
              >
                <option value="fullstack">Fullstack Web Development</option>
                <option value="frontend">Frontend Engineering</option>
                <option value="backend">Backend & Distributed Systems</option>
                <option value="ai_ml">AI & Machine Learning Track</option>
                <option value="devops">DevOps & Cloud Infrastructure</option>
              </select>
            </div>
          </div>

          {/* SECTION 3: ABOUT & BIO */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-[#111827]">3. Short Bio & Interests</h3>
              <p className="text-xs text-[#6B7280]">
                Write a brief summary of what drives you as a student software engineer.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider">
                  Bio Summary
                </label>
                <span className={`text-[10px] font-bold ${
                  (profile.bio || '').length > 180 ? 'text-[#DC2626]' : 'text-[#6B7280]'
                }`}>
                  {(profile.bio || '').length} / 180
                </span>
              </div>
              <textarea
                rows={3}
                maxLength={180}
                placeholder="CS Undergrad passionate about building high-performance web products..."
                value={profile.bio || ''}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition-all leading-relaxed"
              />
            </div>

            {/* Tag-based Interests Editor */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider">
                Engineering Focus & Interests
              </label>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add an interest (e.g. Open Source, System Architecture)..."
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddInterest();
                    }
                  }}
                  className="flex-1 px-3.5 py-2 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() => handleAddInterest()}
                  className="px-4 py-2 bg-[#111827] hover:bg-[#2563EB] text-white font-bold text-xs rounded-xl transition-colors shrink-0"
                >
                  + Add
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(profile.interests || []).map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-[#EFF6FF] border border-[#2563EB]/20 text-[#2563EB] text-xs font-semibold rounded-lg flex items-center gap-1.5"
                  >
                    <span>{interest}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveInterest(interest)}
                      className="hover:text-[#DC2626] transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 4: TECHNICAL SKILLS EDITOR */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-base font-extrabold text-[#111827]">4. Technical Skills</h3>
              </div>
              <p className="text-xs text-[#6B7280]">
                Add technologies, languages, and frameworks in your active stack.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Type a skill (e.g. React, TypeScript, Docker) and press Enter..."
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSkill();
                    }
                  }}
                  className="flex-1 px-3.5 py-2 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <button
                  type="button"
                  onClick={() => handleAddSkill()}
                  className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs rounded-xl transition-colors shrink-0"
                >
                  + Add Skill
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(profile.skills || []).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-[#FAFAF8] border border-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-2xs"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-[#6B7280] hover:text-[#DC2626] transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 5: EDUCATION SECTION */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-base font-extrabold text-[#111827]">5. Education & College</h3>
              </div>
              <p className="text-xs text-[#6B7280]">
                Add your current institution or college details.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Institution Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Indian Institute of Technology Bombay"
                  value={profile.education?.institution || profile.collegeName || ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      collegeName: e.target.value,
                      education: {
                        ...(profile.education || {
                          institution: '',
                          degree: 'B.Tech',
                          fieldOfStudy: 'Computer Science',
                          graduationYear: profile.graduationYear || 2026,
                        }),
                        institution: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Degree
                </label>
                <input
                  type="text"
                  placeholder="e.g. B.Tech / B.E. / B.Sc"
                  value={profile.education?.degree || 'B.Tech'}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      education: {
                        ...(profile.education || {
                          institution: profile.collegeName,
                          degree: 'B.Tech',
                          fieldOfStudy: 'Computer Science',
                          graduationYear: profile.graduationYear || 2026,
                        }),
                        degree: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Field of Study
                </label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science & Engineering"
                  value={profile.education?.fieldOfStudy || 'Computer Science'}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      education: {
                        ...(profile.education || {
                          institution: profile.collegeName,
                          degree: 'B.Tech',
                          fieldOfStudy: 'Computer Science',
                          graduationYear: profile.graduationYear || 2026,
                        }),
                        fieldOfStudy: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Expected Graduation Year
                </label>
                <input
                  type="number"
                  min={2020}
                  max={2030}
                  value={profile.graduationYear || 2026}
                  onChange={(e) => {
                    const yr = parseInt(e.target.value, 10) || 2026;
                    setProfile({
                      ...profile,
                      graduationYear: yr,
                      education: {
                        ...(profile.education || {
                          institution: profile.collegeName,
                          degree: 'B.Tech',
                          fieldOfStudy: 'Computer Science',
                          graduationYear: yr,
                        }),
                        graduationYear: yr,
                      },
                    });
                  }}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
            </div>
          </div>

          {/* SECTION 6: DEVELOPER LINKS */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#2563EB]" />
                <h3 className="text-base font-extrabold text-[#111827]">6. Developer Links</h3>
              </div>
              <p className="text-xs text-[#6B7280]">
                Connect your external social proof and code repositories.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  GitHub Username / Handle
                </label>
                <input
                  type="text"
                  placeholder="aaravsharma-dev"
                  value={profile.githubUsername || ''}
                  onChange={(e) => setProfile({ ...profile, githubUsername: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  LinkedIn Profile URL
                </label>
                <input
                  type="text"
                  placeholder="linkedin.com/in/aaravsharma-dev"
                  value={profile.linkedinProfile || ''}
                  onChange={(e) => setProfile({ ...profile, linkedinProfile: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#111827] uppercase tracking-wider mb-1.5">
                  Personal Portfolio Website
                </label>
                <input
                  type="text"
                  placeholder="https://aaravsharma.dev"
                  value={profile.portfolioUrl || ''}
                  onChange={(e) => setProfile({ ...profile, portfolioUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl text-xs text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
            </div>
          </div>

          {/* Sticky Bottom Save Action Bar */}
          <div className="pt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-2.5 bg-white border border-[#E5E7EB] hover:bg-[#FAFAF8] text-[#111827] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Cancel Edits
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSaved ? 'Saving Profile...' : 'Save Profile Changes'}</span>
            </button>
          </div>

        </form>

      </div>

      <Footer onNavigate={onNavigate} showCTA={false} />
    </PageTransition>
  );
};
