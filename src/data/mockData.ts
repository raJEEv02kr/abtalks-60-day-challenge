import { StudentDashboardData, ChallengeDay } from '../types';

export const MOCK_CHALLENGE_DAYS: Record<number, ChallengeDay> = {
  1: {
    dayNumber: 1,
    title: 'Hello World & Portfolio Setup',
    shortDescription: 'Set up your developer portfolio repo, clean README structure, and deploy your baseline HTML/CSS site.',
    fullDescription: 'Welcome to Day 1 of the ABTalks 60-Day Challenge! Today is about setting up your foundation. You will create a dedicated public GitHub repository, write a structured README.md detailing your 60-day goal, and deploy a responsive personal bio card using clean semantic HTML and modern CSS.',
    track: 'fullstack',
    estimatedEffortMinutes: 45,
    learningObjectives: [
      'Initialize a public GitHub repository with open-source MIT license',
      'Design clean semantic HTML5 markup without frameworks',
      'Publish live build via GitHub Pages or Cloud hosting'
    ],
    requirements: [
      'Public GitHub repository named "abtalks-60day-challenge"',
      'Well-formatted README with daily log table',
      'Live website link included in GitHub repo bio',
      'LinkedIn post reflecting on starting the 60-day journey'
    ],
    resources: [
      { title: 'Markdown Cheatsheet for GitHub READMEs', url: 'https://docs.github.com/en/get-started/writing-on-github', type: 'guide' },
      { title: 'Semantic HTML & Accessibility Primer', url: 'https://developer.mozilla.org/en-US/docs/Learn/Accessibility', type: 'doc' }
    ]
  },
  12: {
    dayNumber: 12,
    title: 'Interactive Kanban State Manager',
    shortDescription: 'Build a drag-and-drop or column-based task board in pure TypeScript with LocalStorage persistence.',
    fullDescription: 'Day 12 challenges you to construct a robust Kanban task manager. You will handle multi-column state transitions (To Do, In Progress, Completed), drag-and-drop or button-driven task migration, local persistence across browser reloads, and keyboard accessibility for rapid task creation.',
    track: 'fullstack',
    estimatedEffortMinutes: 75,
    learningObjectives: [
      'Manage complex multi-list state transitions in React/TypeScript',
      'Implement LocalStorage sync with optimistic UI updates',
      'Ensure WCAG keyboard accessibility for drag and focus controls'
    ],
    requirements: [
      'Create, edit, and delete tasks across 3 status columns',
      'Persist all state changes to local storage automatically',
      'Include filter by tags or search keyword',
      'GitHub commit with descriptive commit message and repository link',
      'LinkedIn post demonstrating task board GIF or video walkthrough'
    ],
    resources: [
      { title: 'HTML Drag and Drop API Guide - MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API', type: 'doc' },
      { title: 'Designing Accessible Task Cards & Modals', url: 'https://www.w3.org/WAI/ARIA/apg/', type: 'guide' },
      { title: 'Sample Kanban Architecture Architecture Diagram', url: 'https://github.com', type: 'template' }
    ]
  },
  13: {
    dayNumber: 13,
    title: 'RESTful API Proxy & Rate Limiter',
    shortDescription: 'Build a lightweight Node/Express middleware to cache third-party weather data and handle API rate limits.',
    fullDescription: 'On Day 13, step into backend engineering by writing an Express proxy endpoint that fetches data from an external public API, applies in-memory TTL caching, and gracefully handles client rate limits.',
    track: 'fullstack',
    estimatedEffortMinutes: 90,
    learningObjectives: [
      'Construct secure server-side proxy routes to shield API keys',
      'Implement key-value cache to prevent redundant external calls',
      'Handle HTTP status codes (429 Too Many Requests, 500 Failures)'
    ],
    requirements: [
      'Express.js proxy router shielding secret keys',
      'In-memory TTL cache mechanism',
      'Postman / cURL test suite output screenshot in README'
    ],
    resources: [
      { title: 'Express Middleware Pattern Guide', url: 'https://expressjs.com', type: 'doc' }
    ]
  }
};

export const MOCK_STUDENT_DASHBOARD: StudentDashboardData = {
  student: {
    id: 'std_9921',
    name: 'Aarav Sharma',
    username: 'aarav_builds',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    bannerUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    headline: 'Full Stack Engineer | React, Node.js & System Architecture Enthusiast',
    collegeName: 'IIT Bombay',
    graduationYear: 2026,
    track: 'fullstack',
    bio: 'CS Undergrad passionate about building high-performance web products, distributed systems, and open-source developer tooling.',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Git'],
    interests: ['Full Stack Architecture', 'Open Source Tooling', 'System Design', 'AI Engineering', 'DevOps'],
    education: {
      institution: 'Indian Institute of Technology (IIT), Bombay',
      degree: 'B.Tech',
      fieldOfStudy: 'Computer Science & Engineering',
      graduationYear: 2026,
    },
    githubUsername: 'aaravsharma-dev',
    linkedinProfile: 'linkedin.com/in/aaravsharma-dev',
    portfolioUrl: 'https://aaravsharma.dev',
    joinedDate: '2026-07-27'
  },
  streak: {
    currentStreak: 11,
    bestStreak: 11,
    totalDaysCompleted: 11,
    lastActiveDate: '2026-08-06',
    isStreakBroken: false,
    canRecoverStreak: false
  },
  standing: {
    rank: 42,
    totalParticipants: 1240,
    percentile: 96.6,
    leagueName: 'Sprint Master Tier'
  },
  todayDayNumber: 12,
  todayTask: MOCK_CHALLENGE_DAYS[12],
  todaySubmission: {
    dayNumber: 12,
    status: 'in_progress',
    proof: {
      githubRepoUrl: 'https://github.com/aaravsharma-dev/abtalks-day12-kanban',
      githubCommitUrl: '',
      linkedinPostUrl: ''
    }
  },
  submissions: {
    1: {
      dayNumber: 1,
      status: 'completed',
      proof: {
        githubRepoUrl: 'https://github.com/aaravsharma-dev/abtalks-60day-challenge',
        githubCommitUrl: 'https://github.com/aaravsharma-dev/abtalks-60day-challenge/commit/7a2f1b',
        linkedinPostUrl: 'https://linkedin.com/posts/aarav-day1-build',
        submittedAt: '2026-07-27T22:14:00Z'
      }
    },
    2: { dayNumber: 2, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day2', linkedinPostUrl: 'https://linkedin.com/posts/day2' } },
    3: { dayNumber: 3, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day3', linkedinPostUrl: 'https://linkedin.com/posts/day3' } },
    4: { dayNumber: 4, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day4', linkedinPostUrl: 'https://linkedin.com/posts/day4' } },
    5: { dayNumber: 5, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day5', linkedinPostUrl: 'https://linkedin.com/posts/day5' } },
    6: { dayNumber: 6, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day6', linkedinPostUrl: 'https://linkedin.com/posts/day6' } },
    7: { dayNumber: 7, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day7', linkedinPostUrl: 'https://linkedin.com/posts/day7' } },
    8: { dayNumber: 8, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day8', linkedinPostUrl: 'https://linkedin.com/posts/day8' } },
    9: { dayNumber: 9, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day9', linkedinPostUrl: 'https://linkedin.com/posts/day9' } },
    10: { dayNumber: 10, status: 'completed', proof: { githubRepoUrl: 'https://github.com/aaravsharma-dev/day10', linkedinPostUrl: 'https://linkedin.com/posts/day10' } },
    11: {
      dayNumber: 11,
      status: 'completed',
      proof: {
        githubRepoUrl: 'https://github.com/aaravsharma-dev/day11-auth',
        githubCommitUrl: 'https://github.com/aaravsharma-dev/day11-auth/commit/8c31e9',
        linkedinPostUrl: 'https://linkedin.com/posts/aarav-day11-auth-flow',
        submittedAt: '2026-08-06T21:45:00Z'
      }
    }
  },
  achievements: [
    {
      id: 'ach_1',
      title: 'First Proof of Work',
      description: 'Successfully submitted both GitHub and LinkedIn proofs for Day 1.',
      iconName: 'Rocket',
      unlockedAt: '2026-07-27',
      category: 'milestone'
    },
    {
      id: 'ach_2',
      title: '7-Day Unbroken Momentum',
      description: 'Completed 7 consecutive days without missing a single submission.',
      iconName: 'Flame',
      unlockedAt: '2026-08-02',
      category: 'streak'
    },
    {
      id: 'ach_3',
      title: 'Double Digit Developer',
      description: 'Crossed 10 verified daily builds in the challenge.',
      iconName: 'Zap',
      unlockedAt: '2026-08-05',
      category: 'builds'
    },
    {
      id: 'ach_4',
      title: 'Halfway Hero (30 Days)',
      description: 'Reach 30 consecutive completed daily challenges.',
      iconName: 'Trophy',
      category: 'milestone',
      progressPercentage: 36
    },
    {
      id: 'ach_5',
      title: '60-Day Finisher Legion',
      description: 'Complete all 60 days and unlock the verified ABTalks Graduate Badge.',
      iconName: 'Award',
      category: 'milestone',
      progressPercentage: 18
    }
  ],
  recentActivities: [
    {
      id: 'act_101',
      dayNumber: 11,
      dayTitle: 'JWT Authentication Flow with Refresh Tokens',
      submittedAt: 'Yesterday, 9:45 PM',
      githubRepoUrl: 'https://github.com/aaravsharma-dev/day11-auth',
      linkedinPostUrl: 'https://linkedin.com/posts/aarav-day11-auth-flow',
      likesCount: 14
    },
    {
      id: 'act_100',
      dayNumber: 10,
      dayTitle: 'Custom Responsive React Carousel Component',
      submittedAt: 'Aug 5, 10:12 PM',
      githubRepoUrl: 'https://github.com/aaravsharma-dev/day10',
      linkedinPostUrl: 'https://linkedin.com/posts/day10',
      likesCount: 9
    },
    {
      id: 'act_99',
      dayNumber: 9,
      dayTitle: 'Debounced Search Bar with Auto-Complete',
      submittedAt: 'Aug 4, 11:02 PM',
      githubRepoUrl: 'https://github.com/aaravsharma-dev/day9',
      linkedinPostUrl: 'https://linkedin.com/posts/day9',
      likesCount: 19
    }
  ]
};

export const MOCK_STUDENT_DASHBOARD_MISSED: StudentDashboardData = {
  ...MOCK_STUDENT_DASHBOARD,
  streak: {
    currentStreak: 0,
    bestStreak: 10,
    totalDaysCompleted: 10,
    lastActiveDate: '2026-08-05',
    isStreakBroken: true,
    canRecoverStreak: true
  },
  submissions: {
    ...MOCK_STUDENT_DASHBOARD.submissions,
    11: {
      dayNumber: 11,
      status: 'missed'
    }
  }
};

export const MOCK_STUDENT_DASHBOARD_EMPTY: StudentDashboardData = {
  student: {
    id: 'std_new_101',
    name: 'Rohan Verma',
    username: 'rohan_codes',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    bannerUrl: '',
    headline: 'Frontend Engineering Student | Exploring React & Web Design',
    collegeName: 'BITS Pilani',
    graduationYear: 2027,
    track: 'frontend',
    bio: 'Aspiring Frontend Engineer excited to start my 60-day coding streak!',
    skills: ['HTML/CSS', 'JavaScript', 'React Basics'],
    interests: ['Frontend UI', 'Web Performance'],
    education: {
      institution: 'BITS Pilani',
      degree: 'B.E.',
      fieldOfStudy: 'Computer Science',
      graduationYear: 2027,
    },
    githubUsername: 'rohanverma-dev',
    linkedinProfile: 'linkedin.com/in/rohanverma-dev',
    portfolioUrl: '',
    joinedDate: '2026-08-08'
  },
  streak: {
    currentStreak: 0,
    bestStreak: 0,
    totalDaysCompleted: 0,
    lastActiveDate: '',
    isStreakBroken: false,
    canRecoverStreak: false
  },
  standing: {
    rank: 1240,
    totalParticipants: 1240,
    percentile: 0.1,
    leagueName: 'Rookie Builder Tier'
  },
  todayDayNumber: 1,
  todayTask: MOCK_CHALLENGE_DAYS[1],
  todaySubmission: {
    dayNumber: 1,
    status: 'not_started'
  },
  submissions: {},
  achievements: [
    {
      id: 'ach_1',
      title: 'First Proof of Work',
      description: 'Submit both GitHub and LinkedIn proofs for Day 1.',
      iconName: 'Rocket',
      category: 'milestone',
      progressPercentage: 0
    },
    {
      id: 'ach_2',
      title: '7-Day Unbroken Momentum',
      description: 'Complete 7 consecutive days without missing a submission.',
      iconName: 'Flame',
      category: 'streak',
      progressPercentage: 0
    }
  ],
  recentActivities: []
};
