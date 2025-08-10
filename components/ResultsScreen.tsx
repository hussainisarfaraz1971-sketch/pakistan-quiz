'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, RefreshCw, Share2, Home } from 'lucide-react';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  onGoHome: () => void;
}

export default function ResultsScreen({ score, totalQuestions, onRestart, onGoHome }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  const getResultMessage = () => {
    if (percentage >= 90) {
      return {
        title: "🏆 Pakistan Expert!",
        message: "Amazing! You're a true Pakistan expert! You know everything about this beautiful country!",
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200"
      };
    } else if (percentage >= 80) {
      return {
        title: "⭐ Great Job!",
        message: "Excellent work! You have a great knowledge of Pakistan! Keep learning and exploring!",
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200"
      };
    } else if (percentage >= 70) {
      return {
        title: "🌟 Well Done!",
        message: "Good job! You're learning a lot about Pakistan. Keep up the great work!",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200"
      };
    } else if (percentage >= 60) {
      return {
        title: "📚 Keep Learning!",
        message: "Not bad! You're getting better at knowing Pakistan. Practice makes perfect!",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
        borderColor: "border-purple-200"
      };
    } else if (percentage >= 50) {
      return {
        title: "💪 You Can Do It!",
        message: "Keep trying! Learning about Pakistan is fun. Don't give up!",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200"
      };
    } else {
      return {
        title: "🎓 Learning Journey!",
        message: "Don't worry! Every expert was once a beginner. Keep exploring Pakistan!",
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200"
      };
    }
  };

  const result = getResultMessage();

  const shareResult = () => {
    const text = `I scored ${score}/${totalQuestions} (${percentage}%) on the Pakistan Quiz! 🇵🇰 Can you beat my score?`;
    if (navigator.share) {
      navigator.share({
        title: 'Pakistan Quiz Results',
        text: text,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-2xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              rotate: { duration: 2, repeat: Infinity },
              scale: { duration: 1.5, repeat: Infinity, repeatDelay: 1 }
            }}
            className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Trophy className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg">
            Quiz Complete!
          </h1>
        </motion.div>

        {/* Results Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`${result.bgColor} ${result.borderColor} border-2 rounded-2xl p-8 mb-8 shadow-xl`}
        >
          {/* Score Display */}
          <div className="text-center mb-6">
            <h2 className={`text-3xl font-bold ${result.color} mb-2`}>
              {result.title}
            </h2>
            
            <div className="flex justify-center mb-4">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className={result.color}
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - percentage / 100)}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - percentage / 100) }}
                    transition={{ duration: 2, delay: 0.5 }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className={`text-4xl font-bold ${result.color}`}>
                      {percentage}%
                    </span>
                    <div className="text-sm text-gray-600">
                      {score}/{totalQuestions}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {result.message}
            </p>
          </div>

          {/* Achievement Badges */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {percentage >= 90 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">👑</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Master</p>
              </motion.div>
            )}
            {percentage >= 70 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">⭐</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Scholar</p>
              </motion.div>
            )}
            {percentage >= 50 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">📚</span>
                </div>
                <p className="text-sm font-semibold text-gray-700">Learner</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Try Again</span>
          </motion.button>

          <motion.button
            onClick={shareResult}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Share2 className="w-5 h-5" />
            <span>Share Score</span>
          </motion.button>

          <motion.button
            onClick={onGoHome}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </motion.button>
        </motion.div>

        {/* Encouragement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-8 text-white/80"
        >
          <p className="text-lg mb-2">Keep exploring Pakistan! 🇵🇰</p>
          <p className="text-sm">There's always more to learn and discover!</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
