import { useState, useEffect, createContext, useContext } from 'react';
import { User } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    // For now, return a mock implementation for development
    return useMockAuth();
  }
  return context;
}

// Mock implementation for development
function useMockAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      // Check if user is already logged in (localStorage)
      const savedUser = localStorage.getItem('ml-platform-user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      setIsLoading(false);
    }, 1000);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Mock login - in real app, this would call the API
      const mockUser: User = {
        id: '1',
        username: 'MLLearner',
        email: email,
        xp: 1250,
        level: 5,
        streakDays: 7,
        joinedAt: '2025-01-01',
        badges: [
          {
            id: 'first-lesson',
            name: 'First Steps',
            description: 'Completed your first lesson',
            icon: '🎯',
            rarity: 'bronze',
            unlockedAt: '2025-01-01'
          },
          {
            id: 'regression-master',
            name: 'Regression Master',
            description: 'Mastered linear regression',
            icon: '📈',
            rarity: 'silver',
            unlockedAt: '2025-01-05'
          }
        ]
      };
      
      localStorage.setItem('ml-platform-user', JSON.stringify(mockUser));
      setUser(mockUser);
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      // Mock registration
      const newUser: User = {
        id: Date.now().toString(),
        username,
        email,
        xp: 0,
        level: 1,
        streakDays: 0,
        joinedAt: new Date().toISOString().split('T')[0],
        badges: []
      };
      
      localStorage.setItem('ml-platform-user', JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('ml-platform-user');
    setUser(null);
  };

  return {
    user,
    isLoading,
    login,
    register,
    logout
  };
}
