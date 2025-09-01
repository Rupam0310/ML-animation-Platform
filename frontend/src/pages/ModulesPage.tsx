import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, 
  BarChart3, 
  Grid3x3, 
  Network, 
  Brain, 
  Target,
  Clock,
  Star,
  Lock,
  CheckCircle
} from 'lucide-react';

const modules = [
  {
    id: 'foundations',
    title: 'Foundations',
    description: 'Linear Algebra & Probability Fundamentals',
    icon: Calculator,
    progress: 100,
    isLocked: false,
    isCompleted: true,
    estimatedTime: 180, // minutes
    xpReward: 500,
    lessonCount: 12,
    color: 'bg-blue-500'
  },
  {
    id: 'supervised',
    title: 'Supervised Learning',
    description: 'Regression & Classification Algorithms',
    icon: BarChart3,
    progress: 65,
    isLocked: false,
    isCompleted: false,
    estimatedTime: 240,
    xpReward: 750,
    lessonCount: 15,
    color: 'bg-green-500'
  },
  {
    id: 'unsupervised',
    title: 'Unsupervised Learning',
    description: 'Clustering & Dimensionality Reduction',
    icon: Grid3x3,
    progress: 0,
    isLocked: false,
    isCompleted: false,
    estimatedTime: 200,
    xpReward: 600,
    lessonCount: 10,
    color: 'bg-purple-500'
  },
  {
    id: 'neural-networks',
    title: 'Neural Networks',
    description: 'Deep Learning Fundamentals',
    icon: Network,
    progress: 0,
    isLocked: true,
    isCompleted: false,
    estimatedTime: 300,
    xpReward: 1000,
    lessonCount: 18,
    color: 'bg-orange-500'
  },
  {
    id: 'advanced',
    title: 'Advanced ML',
    description: 'SVM, Ensemble Methods & Optimization',
    icon: Brain,
    progress: 0,
    isLocked: true,
    isCompleted: false,
    estimatedTime: 280,
    xpReward: 900,
    lessonCount: 14,
    color: 'bg-red-500'
  },
  {
    id: 'applications',
    title: 'Real-World Applications',
    description: 'Projects & Case Studies',
    icon: Target,
    progress: 0,
    isLocked: true,
    isCompleted: false,
    estimatedTime: 360,
    xpReward: 1200,
    lessonCount: 8,
    color: 'bg-indigo-500'
  }
];

export function ModulesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Learning Modules</h1>
          <p className="text-gray-600 mt-2">
            Progress through Stanford CS229-aligned modules to master Machine Learning
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Overall Progress</p>
          <p className="text-2xl font-bold text-gray-900">2/6 Completed</p>
        </div>
      </div>

      {/* Learning Path */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;
          
          return (
            <div
              key={module.id}
              className={`relative ${
                module.isLocked 
                  ? 'opacity-60 cursor-not-allowed' 
                  : 'cursor-pointer hover:shadow-lg'
              } transition-all duration-200`}
            >
              <Link
                to={module.isLocked ? '#' : `/modules/${module.id}`}
                onClick={(e) => module.isLocked && e.preventDefault()}
                className="block"
              >
                <div className="ml-card h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${module.color} text-white`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {module.isCompleted && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                      {module.isLocked && (
                        <Lock className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {module.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {module.description}
                  </p>

                  {/* Progress Bar */}
                  {!module.isLocked && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-500">Progress</span>
                        <span className="text-xs font-medium text-gray-700">{module.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${module.color}`}
                          style={{ width: `${module.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{Math.floor(module.estimatedTime / 60)}h {module.estimatedTime % 60}m</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>{module.xpReward} XP</span>
                      </span>
                    </div>
                    <span>{module.lessonCount} lessons</span>
                  </div>

                  {/* Status Badge */}
                  <div className="mt-4">
                    {module.isCompleted && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        ✓ Completed
                      </span>
                    )}
                    {!module.isLocked && !module.isCompleted && module.progress > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        In Progress
                      </span>
                    )}
                    {!module.isLocked && module.progress === 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Not Started
                      </span>
                    )}
                    {module.isLocked && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                        🔒 Locked
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Learning Tips */}
      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 Learning Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-gray-800 mb-1">Stay Consistent</h4>
            <p className="text-gray-600">Complete at least one lesson daily to maintain your streak</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-1">Practice Regularly</h4>
            <p className="text-gray-600">Use the ML Playground to reinforce your learning</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-1">Join the Community</h4>
            <p className="text-gray-600">Compete on leaderboards and share your progress</p>
          </div>
        </div>
      </div>
    </div>
  );
}
