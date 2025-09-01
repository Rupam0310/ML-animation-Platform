import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  FlaskConical, 
  Trophy, 
  Clock, 
  TrendingUp, 
  Target,
  Zap,
  Star,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function HomePage() {
  const { user } = useAuth();

  if (!user) return null;

  // Mock data for dashboard
  const recentActivity = [
    { type: 'completed', lesson: 'Linear Regression Basics', module: 'Supervised Learning', xp: 50, time: '2 hours ago' },
    { type: 'badge', name: 'Regression Master', rarity: 'silver', time: '1 day ago' },
    { type: 'started', lesson: 'Logistic Regression', module: 'Supervised Learning', time: '3 days ago' },
  ];

  const suggestedNext = [
    {
      title: 'Logistic Regression Playground',
      description: 'Interactive decision boundary visualization',
      module: 'Supervised Learning',
      difficulty: 'Intermediate',
      estimatedTime: 25,
      xpReward: 75
    },
    {
      title: 'K-Means Clustering Game',
      description: 'Drag and drop clustering challenge',
      module: 'Unsupervised Learning',
      difficulty: 'Beginner',
      estimatedTime: 15,
      xpReward: 50
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user.username}! 👋</h1>
            <p className="text-white text-opacity-90 text-lg">
              Ready to continue your machine learning journey?
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-5 w-5" />
              <span className="text-lg font-semibold">{user.streakDays} day streak</span>
            </div>
            <p className="text-white text-opacity-80">Keep it going!</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="ml-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total XP</p>
              <p className="text-2xl font-bold text-gray-900">{user.xp.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="ml-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Current Level</p>
              <p className="text-2xl font-bold text-gray-900">{user.level}</p>
            </div>
            <Star className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
        
        <div className="ml-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Badges Earned</p>
              <p className="text-2xl font-bold text-gray-900">{user.badges.length}</p>
            </div>
            <Trophy className="h-8 w-8 text-purple-500" />
          </div>
        </div>
        
        <div className="ml-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Study Time</p>
              <p className="text-2xl font-bold text-gray-900">12.5h</p>
            </div>
            <Clock className="h-8 w-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Continue Learning */}
        <div className="lg:col-span-2">
          <div className="ml-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
              <Link to="/modules" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View all modules
              </Link>
            </div>
            
            <div className="space-y-4">
              {suggestedNext.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded">{item.module}</span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{item.estimatedTime} min</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Target className="h-3 w-3" />
                          <span>{item.xpReward} XP</span>
                        </span>
                      </div>
                    </div>
                    <Link 
                      to={`/modules/${item.module.toLowerCase().replace(' ', '-')}`}
                      className="ml-button-primary text-sm px-4 py-2"
                    >
                      Start
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="ml-card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'completed' ? 'bg-green-100' :
                    activity.type === 'badge' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    {activity.type === 'completed' && <BookOpen className="h-4 w-4 text-green-600" />}
                    {activity.type === 'badge' && <Trophy className="h-4 w-4 text-yellow-600" />}
                    {activity.type === 'started' && <Target className="h-4 w-4 text-blue-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.type === 'completed' && `Completed ${activity.lesson}`}
                      {activity.type === 'badge' && `Earned "${activity.name}" badge`}
                      {activity.type === 'started' && `Started ${activity.lesson}`}
                    </p>
                    {(activity.type === 'completed' || activity.type === 'started') && (
                      <p className="text-xs text-gray-500">{activity.module}</p>
                    )}
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                  {activity.type === 'completed' && (
                    <span className="text-xs font-medium text-green-600">+{activity.xp} XP</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="ml-card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link 
                to="/playground"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <FlaskConical className="h-5 w-5 text-purple-500" />
                  <span className="font-medium text-gray-900">ML Playground</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </Link>
              
              <Link 
                to="/leaderboard"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium text-gray-900">Leaderboard</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </Link>
              
              <Link 
                to="/profile"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-blue-500" />
                  <span className="font-medium text-gray-900">View Badges</span>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
