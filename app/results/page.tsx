'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Trophy, Target, Clock, CheckCircle2, XCircle, TrendingUp, Award, Star, RefreshCw } from 'lucide-react'
import Link from 'next/link'

interface QuizResult {
  score: number
  correctAnswers: number
  totalQuestions: number
  timeSpent: number
  timestamp: number
}

const getMotivationalMessage = (score: number) => {
  if (score >= 90) return { message: 'Excellent Work! 🎉', color: 'text-green-400', description: 'You&apos;re a math genius! Keep up the amazing work.' }
  if (score >= 70) return { message: 'Good Job! 👏', color: 'text-secondary', description: 'Great performance! A little more practice and you&apos;ll be perfect.' }
  if (score >= 50) return { message: 'Nice Try! 💪', color: 'text-yellow-400', description: 'You&apos;re on the right track. Keep practicing!' }
  return { message: 'Practice Makes Perfect! 📚', color: 'text-primary', description: 'Don&apos;t give up! Every expert was once a beginner.' }
}

const achievements = [
  { icon: Trophy, title: 'Quiz Champion', description: 'Complete 10 quizzes', progress: 60 },
  { icon: Star, title: 'Perfect Score', description: 'Get 100% on any quiz', progress: 0 },
  { icon: Target, title: 'Consistent Learner', description: '7-day streak', progress: 40 },
  { icon: Award, title: 'Math Master', description: 'Complete all categories', progress: 25 },
]

export default function ResultsPage() {
  const [result, setResult] = useState<QuizResult | null>(null)
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    // Load result from localStorage
    const savedResult = localStorage.getItem('quizResult')
    if (savedResult) {
      const parsed = JSON.parse(savedResult)
      setResult(parsed)
      
      // Animate score counter
      const duration = 1500
      const steps = 60
      const increment = parsed.score / steps
      let current = 0
      
      const timer = setInterval(() => {
        current += increment
        if (current >= parsed.score) {
          setAnimatedScore(parsed.score)
          clearInterval(timer)
        } else {
          setAnimatedScore(Math.round(current))
        }
      }, duration / steps)
      
      return () => clearInterval(timer)
    }
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  const motivation = result ? getMotivationalMessage(result.score) : getMotivationalMessage(0)

  // No result available
  if (!result) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-24 pb-12 flex items-center justify-center">
          <div className="max-w-lg mx-auto px-4 text-center animate-fade-in-up">
            <div className="w-24 h-24 rounded-2xl glass mx-auto mb-6 flex items-center justify-center">
              <Trophy className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              No Results Yet
            </h1>
            <p className="text-muted-foreground mb-8">
              Take a quiz first to see your results here!
            </p>
            <Link
              href="/quiz"
              className="gradient-btn px-8 py-4 rounded-xl font-semibold text-primary-foreground inline-flex items-center gap-2"
            >
              Start a Quiz
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="w-20 h-20 rounded-2xl gradient-btn mx-auto mb-4 flex items-center justify-center animate-pulse-glow">
              <Trophy className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Quiz Completed Successfully 🎉
            </h1>
            <p className={`text-xl font-semibold ${motivation.color}`}>
              {motivation.message}
            </p>
            <p className="text-muted-foreground mt-2">{motivation.description}</p>
          </div>

          {/* Score Circle and Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Main Score Card */}
            <div className="md:col-span-1 gradient-border rounded-2xl p-8 flex flex-col items-center justify-center animate-fade-in-up stagger-1">
              {/* Circular Progress */}
              <div className="relative w-48 h-48 mb-4">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-muted/30"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${animatedScore * 2.83} 283`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
                {/* Score text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold gradient-text">{animatedScore}%</span>
                  <span className="text-sm text-muted-foreground">Your Score</span>
                </div>
              </div>
              
              <p className="text-foreground font-medium">
                {result.correctAnswers} / {result.totalQuestions} Correct
              </p>
            </div>

            {/* Stats Grid */}
            <div className="md:col-span-2 grid grid-cols-2 gap-4 animate-fade-in-up stagger-2">
              {/* Correct Answers */}
              <div className="gradient-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{result.correctAnswers}</p>
                    <p className="text-sm text-muted-foreground">Correct</p>
                  </div>
                </div>
              </div>

              {/* Wrong Answers */}
              <div className="gradient-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                    <XCircle className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{result.totalQuestions - result.correctAnswers}</p>
                    <p className="text-sm text-muted-foreground">Incorrect</p>
                  </div>
                </div>
              </div>

              {/* Time Spent */}
              <div className="gradient-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{formatTime(result.timeSpent)}</p>
                    <p className="text-sm text-muted-foreground">Time Spent</p>
                  </div>
                </div>
              </div>

              {/* Accuracy */}
              <div className="gradient-border rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{result.score}%</p>
                    <p className="text-sm text-muted-foreground">Accuracy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="mb-12 animate-fade-in-up stagger-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Your Achievements</h2>
              <span className="text-sm text-muted-foreground">1 of 4 completed</span>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={achievement.title}
                  className={`gradient-border rounded-2xl p-5 transition-all duration-300 hover:scale-105 ${
                    achievement.progress === 100 ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl mb-3 flex items-center justify-center ${
                    achievement.progress === 100 ? 'gradient-btn' : 'bg-muted/50'
                  }`}>
                    <achievement.icon className={`w-6 h-6 ${
                      achievement.progress === 100 ? 'text-primary-foreground' : 'text-muted-foreground'
                    }`} />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{achievement.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{achievement.description}</p>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{achievement.progress}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Overview */}
          <div className="gradient-border rounded-2xl p-6 mb-12 animate-fade-in-up stagger-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Performance Overview</h3>
                <p className="text-sm text-muted-foreground">Your progress across categories</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { name: 'Algebra', score: 85, color: 'from-primary to-primary/50' },
                { name: 'Geometry', score: 72, color: 'from-secondary to-secondary/50' },
                { name: 'Logic', score: 90, color: 'from-chart-3 to-chart-3/50' },
              ].map((category) => (
                <div key={category.name}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-foreground font-medium">{category.name}</span>
                    <span className="text-muted-foreground">{category.score}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${category.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-5">
            <Link
              href="/quiz"
              className="w-full sm:w-auto glass px-8 py-4 rounded-xl font-semibold text-foreground flex items-center justify-center gap-2 hover:bg-muted/50 transition-all"
            >
              <RefreshCw className="w-5 h-5" />
              Take Another Quiz
            </Link>
            <Link
              href="/tests"
              className="w-full sm:w-auto gradient-btn px-8 py-4 rounded-xl font-semibold text-primary-foreground flex items-center justify-center gap-2"
            >
              Browse More Tests
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
