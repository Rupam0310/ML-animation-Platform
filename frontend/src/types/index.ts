// User and Authentication Types
export interface User {
  id: string;
  username: string;
  email: string;
  xp: number;
  level: number;
  streakDays: number;
  joinedAt: string;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlockedAt?: string;
}

// Learning Module Types
export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  isLocked: boolean;
  progress: number; // 0-100
  estimatedTime: number; // minutes
  xpReward: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  type: 'interactive' | 'quiz' | 'playground' | 'project';
  order: number;
  isCompleted: boolean;
  content: LessonContent;
}

export interface LessonContent {
  theory?: string;
  interactive?: InteractiveContent;
  quiz?: QuizContent;
  playground?: PlaygroundContent;
}

// Interactive Content Types
export interface InteractiveContent {
  type: 'vector-playground' | 'probability-simulator' | 'regression-visualizer' | 'clustering-game';
  config: Record<string, any>;
  initialState: Record<string, any>;
}

export interface QuizContent {
  questions: QuizQuestion[];
  passingScore: number; // percentage
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'numerical' | 'code';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  points: number;
}

export interface PlaygroundContent {
  type: 'linear-regression' | 'logistic-regression' | 'kmeans' | 'pca' | 'svm' | 'neural-network';
  config: PlaygroundConfig;
}

export interface PlaygroundConfig {
  defaultParams: Record<string, number>;
  paramRanges: Record<string, { min: number; max: number; step: number }>;
  visualizations: string[];
  dataset?: string;
}

// ML Algorithm Types
export interface MLResult {
  success: boolean;
  data?: any;
  visualization?: VisualizationData;
  metrics?: Record<string, number>;
  error?: string;
}

export interface VisualizationData {
  type: 'scatter' | 'line' | 'heatmap' | 'surface' | 'network';
  data: any[];
  layout?: any;
  config?: any;
}

// API Response Types
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Progress Tracking
export interface UserProgress {
  userId: string;
  moduleId: string;
  lessonId: string;
  completedAt: string;
  score?: number;
  timeSpent: number; // seconds
}

export interface Leaderboard {
  period: 'daily' | 'weekly' | 'monthly' | 'all-time';
  users: LeaderboardEntry[];
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  xp: number;
  completedModules: number;
  avatar?: string;
}

// Game State
export interface GameState {
  currentModule?: string;
  currentLesson?: string;
  userAnswers: Record<string, any>;
  startTime: number;
  isPlaying: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}
