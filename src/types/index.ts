/**
 * ABTalks Domain Types & Models
 * Scalable type definitions for 60-day student coding challenge.
 */

export type SubmissionStatus = 'not_started' | 'in_progress' | 'completed' | 'missed';

export type ChallengeTrack = 'fullstack' | 'frontend' | 'backend' | 'ai_ml' | 'devops';

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  graduationYear: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bannerUrl?: string;
  headline: string;
  collegeName: string;
  graduationYear: number;
  track: ChallengeTrack;
  bio: string;
  skills: string[];
  interests: string[];
  education?: Education;
  githubUsername: string;
  linkedinProfile: string;
  portfolioUrl?: string;
  joinedDate: string;
}

export interface ChallengeDay {
  dayNumber: number; // 1 to 60
  title: string;
  shortDescription: string;
  fullDescription: string;
  track: ChallengeTrack;
  estimatedEffortMinutes: number;
  learningObjectives: string[];
  requirements: string[];
  resources: {
    title: string;
    url: string;
    type: 'doc' | 'video' | 'template' | 'guide';
  }[];
  isToday?: boolean;
}

export interface ProofOfWork {
  githubRepoUrl: string;
  githubCommitUrl?: string;
  linkedinPostUrl: string;
  notes?: string;
  submittedAt?: string;
}

export interface DailySubmission {
  dayNumber: number;
  status: SubmissionStatus;
  proof?: ProofOfWork;
  feedback?: {
    verified: boolean;
    peerCommentsCount: number;
  };
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlockedAt?: string; // ISO date or null if locked
  category: 'streak' | 'builds' | 'community' | 'milestone';
  progressPercentage?: number;
}

export interface StudentStanding {
  rank: number;
  totalParticipants: number;
  percentile: number;
  leagueName: string; // e.g. "Diamond Builders"
}

export interface StreakInfo {
  currentStreak: number;
  bestStreak: number;
  totalDaysCompleted: number;
  lastActiveDate: string; // YYYY-MM-DD
  isStreakBroken: boolean;
  canRecoverStreak: boolean;
}

export interface ActivityFeedItem {
  id: string;
  dayNumber: number;
  dayTitle: string;
  submittedAt: string;
  githubRepoUrl: string;
  linkedinPostUrl: string;
  likesCount: number;
}

export interface StudentDashboardData {
  student: StudentProfile;
  streak: StreakInfo;
  standing: StudentStanding;
  todayDayNumber: number;
  todayTask: ChallengeDay;
  todaySubmission: DailySubmission;
  submissions: Record<number, DailySubmission>; // key is dayNumber
  achievements: Achievement[];
  recentActivities: ActivityFeedItem[];
}
