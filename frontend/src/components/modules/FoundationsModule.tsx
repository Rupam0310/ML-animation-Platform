import React, { useState } from 'react';
import { VectorPlayground } from '../visualizations/VectorPlayground';
import { ProbabilitySimulator } from '../visualizations/ProbabilitySimulator';
import { CheckCircle, Lock, Clock, Star } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  type: 'interactive' | 'quiz' | 'playground';
  isCompleted: boolean;
  isLocked: boolean;
  estimatedTime: number;
  xpReward: number;
  component?: React.ComponentType<any>;
}

export function FoundationsModule() {
  const [currentLesson, setCurrentLesson] = useState<string | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const lessons: Lesson[] = [
    {
      id: 'vector-playground',
      title: 'Vector Operations Playground',
      description: 'Interactive vector addition, subtraction, and dot products',
      type: 'interactive',
      isCompleted: completedLessons.has('vector-playground'),
      isLocked: false,
      estimatedTime: 20,
      xpReward: 50,
      component: VectorPlayground
    },
    {
      id: 'probability-distributions',
      title: 'Probability Distributions',
      description: 'Explore normal, binomial, and other distributions',
      type: 'interactive',
      isCompleted: completedLessons.has('probability-distributions'),
      isLocked: false,
      estimatedTime: 25,
      xpReward: 50,
      component: ProbabilitySimulator
    },
    {
      id: 'linear-algebra-quiz',
      title: 'Linear Algebra Quiz',
      description: 'Test your understanding of vectors and matrices',
      type: 'quiz',
      isCompleted: completedLessons.has('linear-algebra-quiz'),
      isLocked: !completedLessons.has('vector-playground'),
      estimatedTime: 15,
      xpReward: 75
    }
  ];

  const handleLessonComplete = (lessonId: string) => {
    setCompletedLessons(prev => new Set([...prev, lessonId]));
    // Award XP and update progress
    console.log(`Lesson ${lessonId} completed!`);
  };

  const currentLessonData = lessons.find(lesson => lesson.id === currentLesson);

  if (currentLesson && currentLessonData) {
    const LessonComponent = currentLessonData.component;
    
    return (
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <button 
            onClick={() => setCurrentLesson(null)}
            className="hover:text-primary-600 transition-colors"
          >
            Foundations
          </button>
          <span>→</span>
          <span className="text-gray-900 font-medium">{currentLessonData.title}</span>
        </div>

        {/* Lesson Content */}
        {LessonComponent && (
          <LessonComponent onComplete={() => handleLessonComplete(currentLesson)} />
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentLesson(null)}
            className="ml-button-secondary"
          >
            ← Back to Module
          </button>
          
          <button
            onClick={() => handleLessonComplete(currentLesson)}
            className="ml-button-primary"
          >
            Mark as Complete
          </button>
        </div>
      </div>
    );
  }

  // Module overview
  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Foundations</h1>
        <p className="text-white text-opacity-90 text-lg mb-4">
          Master the mathematical fundamentals of Machine Learning
        </p>
        <div className="flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>3 hours total</span>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-4 w-4" />
            <span>500 XP available</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>{completedLessons.size}/{lessons.length} completed</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="ml-card">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium text-gray-900">Module Progress</h3>
          <span className="text-sm text-gray-600">
            {Math.round((completedLessons.size / lessons.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(completedLessons.size / lessons.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Lessons</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className={`ml-card cursor-pointer transition-all duration-200 ${
                lesson.isLocked 
                  ? 'opacity-60 cursor-not-allowed' 
                  : 'hover:shadow-lg hover:scale-105'
              }`}
              onClick={() => !lesson.isLocked && setCurrentLesson(lesson.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    lesson.isCompleted 
                      ? 'bg-green-500 text-white' 
                      : lesson.isLocked 
                      ? 'bg-gray-300 text-gray-500'
                      : 'bg-blue-500 text-white'
                  }`}>
                    {lesson.isCompleted ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : lesson.isLocked ? (
                      <Lock className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                  </div>
                </div>

                <div className="text-right text-xs text-gray-500">
                  <div className="flex items-center space-x-1 mb-1">
                    <Clock className="h-3 w-3" />
                    <span>{lesson.estimatedTime} min</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3" />
                    <span>{lesson.xpReward} XP</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  lesson.type === 'interactive' ? 'bg-blue-100 text-blue-800' :
                  lesson.type === 'quiz' ? 'bg-purple-100 text-purple-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)}
                </span>

                {lesson.isCompleted && (
                  <span className="text-green-600 text-sm font-medium">✓ Completed</span>
                )}
                {lesson.isLocked && (
                  <span className="text-gray-500 text-sm">🔒 Locked</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Module Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">What You'll Learn</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-blue-800 mb-2">Linear Algebra</h4>
            <ul className="text-gray-700 space-y-1">
              <li>• Vector operations and geometry</li>
              <li>• Dot products and projections</li>
              <li>• Matrix operations fundamentals</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-purple-800 mb-2">Probability & Statistics</h4>
            <ul className="text-gray-700 space-y-1">
              <li>• Common probability distributions</li>
              <li>• Statistical measures and variance</li>
              <li>• Sampling and estimation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
