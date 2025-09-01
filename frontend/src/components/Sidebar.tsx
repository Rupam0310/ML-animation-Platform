import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  FlaskConical, 
  Trophy, 
  User,
  Calculator,
  BarChart3,
  Grid3x3,
  Network,
  Target,
  Brain
} from 'lucide-react';

const navigationItems = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Learning Modules', href: '/modules', icon: BookOpen },
  { name: 'ML Playground', href: '/playground', icon: FlaskConical },
  { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
  { name: 'Profile', href: '/profile', icon: User },
];

const moduleItems = [
  { 
    name: 'Foundations', 
    href: '/modules/foundations', 
    icon: Calculator,
    description: 'Linear Algebra & Probability',
    isLocked: false
  },
  { 
    name: 'Supervised Learning', 
    href: '/modules/supervised', 
    icon: BarChart3,
    description: 'Regression & Classification',
    isLocked: false
  },
  { 
    name: 'Unsupervised Learning', 
    href: '/modules/unsupervised', 
    icon: Grid3x3,
    description: 'Clustering & Dimensionality',
    isLocked: false
  },
  { 
    name: 'Neural Networks', 
    href: '/modules/neural-networks', 
    icon: Network,
    description: 'Deep Learning Basics',
    isLocked: true
  },
  { 
    name: 'Advanced ML', 
    href: '/modules/advanced', 
    icon: Brain,
    description: 'SVM, Ensemble Methods',
    isLocked: true
  },
  { 
    name: 'Applications', 
    href: '/modules/applications', 
    icon: Target,
    description: 'Real-world Projects',
    isLocked: true
  },
];

export function Sidebar() {
  const location = useLocation();

  const isActiveRoute = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-sm border-r border-gray-200 overflow-y-auto">
      <div className="p-4">
        {/* Main Navigation */}
        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(item.href);
            
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-gray-200"></div>

        {/* Learning Modules */}
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Learning Modules
          </h3>
          <div className="space-y-1">
            {moduleItems.map((module) => {
              const Icon = module.icon;
              const isActive = isActiveRoute(module.href);
              
              return (
                <Link
                  key={module.name}
                  to={module.isLocked ? '#' : module.href}
                  className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                    module.isLocked
                      ? 'text-gray-400 cursor-not-allowed'
                      : isActive
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                  onClick={(e) => module.isLocked && e.preventDefault()}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`h-4 w-4 ${module.isLocked ? 'text-gray-400' : ''}`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{module.name}</span>
                        {module.isLocked && (
                          <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                            Locked
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{module.description}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 p-3 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Your Progress</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Modules Completed</span>
              <span className="font-medium">2/6</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Time</span>
              <span className="font-medium">12.5h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rank</span>
              <span className="font-medium">#47</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
