import React from 'react';
import { Link } from 'react-router-dom';
import { User } from '../types';
import { Brain, Trophy, Zap, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface NavbarProps {
  user: User;
}

export function Navbar({ user }: NavbarProps) {
  const { logout } = useAuth();

  const xpToNextLevel = (user.level * 1000) - (user.xp % 1000);
  const xpProgress = ((user.xp % 1000) / 1000) * 100;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 h-16 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between h-full px-6">
        {/* Logo and Brand */}
        <Link to="/" className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-2 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900">ML Platform</span>
        </Link>

        {/* User Stats */}
        <div className="flex items-center space-x-6">
          {/* XP and Level */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Level {user.level}</p>
              <p className="text-xs text-gray-500">{user.xp} XP</p>
            </div>
            <div className="w-24 bg-gray-200 rounded-full h-2">
              <div 
                className="xp-progress h-2 rounded-full"
                style={{ width: `${xpProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Streak */}
          <div className="flex items-center space-x-1">
            <Zap className="h-4 w-4 text-orange-500" />
            <span className="text-sm font-medium text-gray-700">{user.streakDays} days</span>
          </div>

          {/* Badges Count */}
          <Link to="/profile" className="flex items-center space-x-1 hover:text-primary-600 transition-colors">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">{user.badges.length}</span>
          </Link>

          {/* User Menu */}
          <div className="relative group">
            <button className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium">{user.username}</span>
            </button>
            
            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
              <Link 
                to="/profile" 
                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Settings className="h-4 w-4 mr-3" />
                Profile & Settings
              </Link>
              <hr className="my-1" />
              <button 
                onClick={logout}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <LogOut className="h-4 w-4 mr-3" />
                Sign out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
