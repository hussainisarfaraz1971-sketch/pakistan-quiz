'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomeScreen from '@/components/WelcomeScreen';
import QuizCard from '@/components/QuizCard';
import ScoreDisplay from '@/components/ScoreDisplay';
import ResultsScreen from '@/components/ResultsScreen';
import { quizQuestions, QuizQuestion } from '@/data/quizData';

// Client-side only component to prevent hydration mismatches
const ClientOnly = ({ children }: { children: React.ReactNode }) => {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null;
  }

  return <>{children}</>;
};

type GameState = 'welcome' | 'quiz' | 'results';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<QuizQuestion[]>([]);
  const [showScore, setShowScore] = useState(false);

  // Shuffle questions on component mount
  useEffect(() => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  const startQuiz = () => {
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    // Show score after a delay
    setTimeout(() => {
      setShowScore(true);
    }, 2000);

    // Move to next question or end quiz
    setTimeout(() => {
      setCurrentQuestionIndex(prev => {
        if (prev < shuffledQuestions.length - 1) {
          setShowScore(false);
          return prev + 1;
        } else {
          setGameState('results');
          return prev;
        }
      });
    }, 3000);
  };

  const restartQuiz = () => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
  };

  const goHome = () => {
    setGameState('welcome');
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
  };

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-green-600 to-green-700">
      <AnimatePresence mode="wait">
        {gameState === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <WelcomeScreen onStartQuiz={startQuiz} />
          </motion.div>
        )}

        {gameState === 'quiz' && currentQuestion && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col justify-center p-4"
          >
            {/* Score Display */}
            {showScore && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <ScoreDisplay
                  score={score}
                  totalQuestions={shuffledQuestions.length}
                  currentQuestion={currentQuestionIndex + 1}
                />
              </motion.div>
            )}

            {/* Quiz Card */}
            <QuizCard
              key={currentQuestionIndex} // Force re-render when question changes
              question={currentQuestion}
              onAnswer={handleAnswer}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={shuffledQuestions.length}
            />
          </motion.div>
        )}

        {gameState === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ResultsScreen
              score={score}
              totalQuestions={shuffledQuestions.length}
              onRestart={restartQuiz}
              onGoHome={goHome}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decorations */}
      <ClientOnly>
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {/* Floating Stars */}
          {[...Array(20)].map((_, i) => {
            // Use deterministic positions based on index to avoid hydration mismatch
            const left = ((i * 7) % 100) + (i % 3) * 5;
            const top = ((i * 11) % 100) + (i % 4) * 3;
            const delay = (i * 0.3) % 2;
            const duration = 3 + (i % 3);
            
            return (
              <motion.div
                key={i}
                className="absolute text-white/30 text-2xl"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                  duration,
                  repeat: Infinity,
                  delay,
                }}
              >
                ⭐
              </motion.div>
            );
          })}

          {/* Floating Pakistan Flags */}
          {[...Array(5)].map((_, i) => {
            // Use deterministic positions based on index to avoid hydration mismatch
            const left = ((i * 23) % 100) + (i % 2) * 10;
            const top = ((i * 17) % 100) + (i % 3) * 5;
            const delay = (i * 0.5) % 3;
            const duration = 4 + (i % 2);
            
            return (
              <motion.div
                key={`flag-${i}`}
                className="absolute text-4xl opacity-20"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration,
                  repeat: Infinity,
                  delay,
                }}
              >
                🇵🇰
              </motion.div>
            );
          })}
        </div>
      </ClientOnly>
    </div>
  );
}
