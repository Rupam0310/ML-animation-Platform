import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Book, Award, Clock, Star, ArrowRight, Check, Info } from 'lucide-react';
import { VectorPlayground } from '../components/visualizations/VectorPlayground';
import { ProbabilitySimulator } from '../components/visualizations/ProbabilitySimulator';
import { LinearRegressionVisualizer } from '../components/visualizations/LinearRegressionVisualizer';

interface Lesson {
  id: string;
  title: string;
  description: string;
  type: string;
  content: any;
  xp_reward: number;
  estimated_time: number;
  completed: boolean;
}

export function ModuleDetailPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showCongrats, setShowCongrats] = useState(false);

  // Fetch lessons for the module
  useEffect(() => {
    // This would normally be an API call
    const mockLessons = [
      {
        id: 'vector-ops',
        title: 'Vector Operations',
        description: 'Learn about vectors, their operations, and geometric interpretations.',
        type: 'interactive',
        content: {
          type: 'visualization',
          component: 'VectorPlayground'
        },
        xp_reward: 200,
        estimated_time: 45,
        completed: false
      },
      {
        id: 'probability',
        title: 'Probability Distributions',
        description: 'Explore common probability distributions used in machine learning.',
        type: 'interactive',
        content: {
          type: 'visualization',
          component: 'ProbabilitySimulator'
        },
        xp_reward: 200,
        estimated_time: 45,
        completed: false
      },
      {
        id: 'linear-regression',
        title: 'Linear Regression',
        description: 'Understand linear regression through interactive visualization.',
        type: 'interactive',
        content: {
          type: 'visualization',
          component: 'LinearRegressionVisualizer'
        },
        xp_reward: 200,
        estimated_time: 45,
        completed: false
      }
    ];

    setLessons(mockLessons);
  }, [moduleId]);

  const currentLesson = lessons[currentLessonIndex];

  const renderVisualization = (component: string) => {
    switch (component) {
      case 'VectorPlayground':
        return <VectorPlayground onComplete={handleLessonComplete} />;
      case 'ProbabilitySimulator':
        return <ProbabilitySimulator onComplete={handleLessonComplete} />;
      case 'LinearRegressionVisualizer':
        return <LinearRegressionVisualizer onComplete={handleLessonComplete} />;
      default:
        return null;
    }
  };

  const handleLessonComplete = () => {
    // Mark the current lesson as completed
    const updatedLessons = [...lessons];
    updatedLessons[currentLessonIndex].completed = true;
    setLessons(updatedLessons);

    // Show congratulations modal
    setShowCongrats(true);

    // After 2 seconds, hide modal and move to next lesson if available
    setTimeout(() => {
      setShowCongrats(false);
      if (currentLessonIndex < lessons.length - 1) {
        setCurrentLessonIndex(currentLessonIndex + 1);
      }
    }, 2000);
  };

  if (!currentLesson) {
    return (
      <div className="text-center py-12">
        <div className="loading-spinner mx-auto mb-4"></div>
        <p className="text-gray-600">Loading module content...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="ml-card">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {moduleId?.charAt(0).toUpperCase()}{moduleId?.slice(1)}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <Book className="h-4 w-4 mr-1" />
                {lessons.length} Lessons
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {lessons.reduce((acc, lesson) => acc + lesson.estimated_time, 0)} mins
              </span>
              <span className="flex items-center">
                <Star className="h-4 w-4 mr-1" />
                {lessons.reduce((acc, lesson) => acc + lesson.xp_reward, 0)} XP
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Progress:</span>
            <span className="font-medium text-blue-600">
              {lessons.filter(l => l.completed).length}/{lessons.length}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-6">
          <div 
            className="h-full bg-blue-500 rounded-full"
            style={{ 
              width: `${(lessons.filter(l => l.completed).length / lessons.length) * 100}%`,
              transition: 'width 0.5s ease-in-out'
            }}
          ></div>
        </div>

        {/* Lesson Navigation */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              onClick={() => setCurrentLessonIndex(index)}
              className={`p-4 rounded-lg border-2 transition-all ${
                index === currentLessonIndex
                  ? 'border-blue-500 bg-blue-50'
                  : lesson.completed
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-blue-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Lesson {index + 1}
                </span>
                {lesson.completed && (
                  <Check className="h-4 w-4 text-green-500" />
                )}
              </div>
              <h3 className="font-medium text-gray-900 mb-1">{lesson.title}</h3>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <Clock className="h-3 w-3" />
                <span>{lesson.estimated_time}m</span>
                <Star className="h-3 w-3 ml-2" />
                <span>{lesson.xp_reward} XP</span>
              </div>
            </button>
          ))}
        </div>

        {/* Current Lesson */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              {currentLesson.title}
            </h2>
            <div className="flex items-center space-x-2">
              <Info className="h-5 w-5 text-blue-500" />
              <span className="text-sm text-gray-600">
                Complete the challenges to earn XP
              </span>
            </div>
          </div>

          <p className="text-gray-600">{currentLesson.description}</p>

          {/* Interactive Visualization */}
          <div className="mt-6">
            {renderVisualization(currentLesson.content.component)}
          </div>
        </div>
      </div>

      {/* Congratulations Modal */}
      {showCongrats && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md text-center transform animate-bounce">
            <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              🎉 Congratulations!
            </h3>
            <p className="text-gray-600 mb-4">
              You've earned {currentLesson.xp_reward} XP for completing this lesson!
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-blue-600">
              <ArrowRight className="h-4 w-4" />
              <span>Moving to next lesson...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
