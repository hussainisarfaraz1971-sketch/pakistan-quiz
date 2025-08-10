'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Star, BookOpen, Trophy } from 'lucide-react';

interface WelcomeScreenProps {
  onStartQuiz: () => void;
}

export default function WelcomeScreen({ onStartQuiz }: WelcomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex justify-center mb-4">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 3, repeat: Infinity },
                scale: { duration: 2, repeat: Infinity, repeatDelay: 1 }
              }}
              className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center"
            >
              <span className="text-4xl">🇵🇰</span>
            </motion.div>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Pakistan Quiz
          </h1>
          
          <p className="text-xl text-white/90 mb-2">
            Test your knowledge about Pakistan!
          </p>
          
          <p className="text-lg text-white/80">
            Perfect for kids aged 7-12
          </p>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
          >
            <BookOpen className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Learn & Discover</h3>
            <p className="text-white/80 text-sm">
              Discover amazing facts about Pakistan's culture, geography, and history
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
          >
            <Star className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Fun & Interactive</h3>
            <p className="text-white/80 text-sm">
              Enjoy colorful animations and exciting challenges
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
          >
            <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Earn Rewards</h3>
            <p className="text-white/80 text-sm">
              Get points and become a Pakistan expert!
            </p>
          </motion.div>
        </motion.div>

        {/* Quiz Info */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 border border-white/20"
        >
          <h3 className="text-xl font-semibold text-white mb-4">What you'll learn:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-white/90">🏛️ Famous Places</div>
            <div className="text-white/90">🏔️ Mountains & Rivers</div>
            <div className="text-white/90">🏏 Sports & Culture</div>
            <div className="text-white/90">🌺 National Symbols</div>
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.button
            onClick={onStartQuiz}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center mx-auto space-x-3"
          >
            <Play className="w-6 h-6" />
            <span>Start Quiz!</span>
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 text-white/60 text-sm"
        >
          <p>Made with ❤️ for young learners</p>
          <p className="mt-1">15 exciting questions await you!</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
