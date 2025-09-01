export interface Module {
  id: string;
  title: string;
  description: string;
  exercises: Exercise[];
  visualizations: Visualization[];
  status: 'locked' | 'unlocked' | 'completed';
  xpReward: number;
  prerequisites?: string[];
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  type: 'quiz' | 'interactive' | 'coding';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  xpReward: number;
  completed: boolean;
}

export interface Visualization {
  id: string;
  title: string;
  type: 'vector' | 'probability' | 'regression' | 'classification' | 'clustering';
  component: string;
  description: string;
}
