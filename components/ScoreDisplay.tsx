'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Target } from 'lucide-react';

interface ScoreDisplayProps {
  score: number;
  totalQuestions: number;
  currentQuestion: number;
}

export default function ScoreDisplay({ score, totalQuestions, currentQuestion }: ScoreDisplayProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const progress = Math.round((currentQuestion / totalQuestions) * 100);

  const getScoreMessage = () => {
    if (percentage >= 90) return "Amazing! You're a Pakistan expert! 🏆";
    if (percentage >= 80) return "Great job! You know Pakistan well! ⭐";
    if (percentage >= 70) return "Good work! Keep learning! 🌟";
    if (percentage >= 60) return "Not bad! You're getting better! 📚";
    if (percentage >= 50) return "Keep trying! You can do it! 💪";
    return "Don't worry! Learning is fun! 🎓";
  };

  const getScoreColor = () => {
    if (percentage >= 90) return "text-yellow-600";
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 70) return "text-blue-600";
    if (percentage >= 60) return "text-purple-600";
    if (percentage >= 50) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-6 mb-6 max-w-md mx-auto"
    >
      {/* Score Header */}
      <div className="text-center mb-4">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="inline-block"
        >
          <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
        </motion.div>
        <h2 className="text-xl font-bold text-gray-800">Your Score</h2>
      </div>

      {/* Score Circle */}
      <div className="flex justify-center mb-4">
        <div className="relative">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="36"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="36"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className={`${getScoreColor()}`}
              strokeDasharray={`${2 * Math.PI * 36}`}
              strokeDashoffset={`${2 * Math.PI * 36 * (1 - percentage / 100)}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 36 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 36 * (1 - percentage / 100) }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-2xl font-bold ${getScoreColor()}`}>
              {percentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Score Details */}
      <div className="text-center mb-4">
        <p className="text-3xl font-bold text-gray-800 mb-1">
          {score} / {totalQuestions}
        </p>
        <p className={`text-lg font-semibold ${getScoreColor()}`}>
          {getScoreMessage()}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{currentQuestion} / {totalQuestions}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </div>

      {/* Encouragement */}
      <div className="text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Star className="w-6 h-6 text-yellow-400 mx-auto" />
        </motion.div>
        <p className="text-sm text-gray-600 mt-2">
          Keep going! You're doing great! 🎉
        </p>
      </div>
    </motion.div>
  );
}
