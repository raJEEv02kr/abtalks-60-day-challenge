import { StudentProfile } from '../types';
import { MOCK_STUDENT_DASHBOARD } from '../data/mockData';

const STORAGE_KEY = 'abtalks_student_profile_v1';

export const getStudentProfile = (): StudentProfile => {
  if (typeof window === 'undefined') {
    return MOCK_STUDENT_DASHBOARD.student;
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...MOCK_STUDENT_DASHBOARD.student,
        ...parsed,
      };
    }
  } catch (e) {
    console.error('Failed to load student profile from localStorage:', e);
  }
  return MOCK_STUDENT_DASHBOARD.student;
};

export const saveStudentProfile = (profile: StudentProfile): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event('student-profile-updated'));
  } catch (e) {
    console.error('Failed to save student profile to localStorage:', e);
  }
};

export interface ProfileCompletionResult {
  percentage: number;
  missingFields: { key: string; label: string; recommendation: string }[];
  nextRecommendation: string;
}

export const calculateProfileCompletion = (profile: StudentProfile): ProfileCompletionResult => {
  const missingFields: { key: string; label: string; recommendation: string }[] = [];
  let score = 0;

  // Avatar (10%)
  if (profile.avatarUrl && profile.avatarUrl.trim().length > 0) {
    score += 10;
  } else {
    missingFields.push({ key: 'avatar', label: 'Profile Picture', recommendation: 'Upload a profile picture' });
  }

  // Banner (10%)
  if (profile.bannerUrl && profile.bannerUrl.trim().length > 0) {
    score += 10;
  } else {
    missingFields.push({ key: 'banner', label: 'Banner Image', recommendation: 'Add a custom profile banner' });
  }

  // Name (10%)
  if (profile.name && profile.name.trim().length > 0) {
    score += 10;
  } else {
    missingFields.push({ key: 'name', label: 'Full Name', recommendation: 'Enter your full name' });
  }

  // Username (10%)
  if (profile.username && profile.username.trim().length > 0) {
    score += 10;
  } else {
    missingFields.push({ key: 'username', label: 'Username', recommendation: 'Choose a unique username' });
  }

  // Headline (10%)
  if (profile.headline && profile.headline.trim().length > 0) {
    score += 10;
  } else {
    missingFields.push({ key: 'headline', label: 'Headline', recommendation: 'Add a headline summarizing your focus' });
  }

  // Bio (15%)
  if (profile.bio && profile.bio.trim().length > 10) {
    score += 15;
  } else {
    missingFields.push({ key: 'bio', label: 'Short Bio', recommendation: 'Write a short developer bio' });
  }

  // Skills (15%)
  if (profile.skills && profile.skills.length >= 2) {
    score += 15;
  } else if (profile.skills && profile.skills.length === 1) {
    score += 8;
    missingFields.push({ key: 'skills', label: 'Skills', recommendation: 'Add at least 2 technical skills' });
  } else {
    missingFields.push({ key: 'skills', label: 'Skills', recommendation: 'Add technologies you work with' });
  }

  // Interests (10%)
  if (profile.interests && profile.interests.length >= 1) {
    score += 10;
  } else {
    missingFields.push({ key: 'interests', label: 'Interests', recommendation: 'Add engineering areas of interest' });
  }

  // Education (5%)
  if (profile.education && profile.education.institution && profile.education.institution.trim().length > 0) {
    score += 5;
  } else {
    missingFields.push({ key: 'education', label: 'Education', recommendation: 'Add your college or university' });
  }

  // Portfolio / Links (5%)
  if (profile.portfolioUrl && profile.portfolioUrl.trim().length > 0) {
    score += 5;
  } else {
    missingFields.push({ key: 'portfolio', label: 'Portfolio Link', recommendation: 'Add your portfolio website link' });
  }

  const percentage = Math.min(100, Math.max(0, score));
  const nextRecommendation =
    missingFields.length > 0
      ? missingFields[0].recommendation
      : 'Your developer profile is 100% complete!';

  return {
    percentage,
    missingFields,
    nextRecommendation,
  };
};
