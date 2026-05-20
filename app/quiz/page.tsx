'use client'

import { useState, useEffect, useCallback } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Clock, ChevronRight, ChevronLeft, CheckCircle2, XCircle, Trophy, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const quizQuestions = [
  {
    id: 1,
    question: 'What is the value of x in the equation: 2x + 5 = 15?',
    options: ['x = 5', 'x = 10', 'x = 7', 'x = 3'],
    correctAnswer: 0,
    category: 'Algebra',
  },
  {
    id: 2,
    question: 'Simplify: (3x² + 2x) + (x² - 4x)',
    options: ['4x² - 2x', '4x² + 2x', '2x² - 2x', '4x² - 6x'],
    correctAnswer: 0,
    category: 'Algebra',
  },
  {
    id: 3,
    question: 'What is the area of a triangle with base 8 and height 6?',
    options: ['48', '24', '14', '28'],
    correctAnswer: 1,
    category: 'Geometry',
  },
  {
    id: 4,
    question: 'If a circle has a radius of 7, what is its diameter?',
    options: ['7', '14', '21', '3.5'],
    correctAnswer: 1,
    category: 'Geometry',
  },
  {
    id: 5,
    question: 'Solve for y: 3y - 9 = 12',
    options: ['y = 7', 'y = 1', 'y = 21', 'y = 3'],
    correctAnswer: 0,
    category: 'Algebra',
  },
  {
    id: 6,
    question: 'What is 15% of 200?',
    options: ['30', '15', '25', '35'],
    correctAnswer: 0,
    category: 'Algebra',
  },
  {
    id: 7,
    question: 'If all roses are flowers and some flowers fade quickly, which statement is true?',
    options: [
      'All roses fade quickly',
      'Some roses may fade quickly',
      'No roses fade quickly',
      'Roses never fade',
    ],
    correctAnswer: 1,
    category: 'Logic',
  },
  {
    id: 8,
    question: 'What is the sum of interior angles in a hexagon?',
    options: ['720°', '540°', '360°', '900°'],
    correctAnswer: 0,
    category: 'Geometry',
  },
  {
    id: 9,
    question: 'Factorize: x² - 9',
    options: ['(x+3)(x-3)', '(x+9)(x-1)', '(x+3)(x+3)', '(x-3)(x-3)'],
    correctAnswer: 0,
    category: 'Algebra',
  },
  {
    id: 10,
    question: 'If P implies Q, and Q is false, what can we conclude about P?',
    options: ['P is true', 'P is false', 'P could be true or false', 'Cannot determine'],
    correctAnswer: 1,
    category: 'Logic',
  },
]

const QUIZ_TIME = 300 // 5 minutes in seconds

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quizQuestions.length).fill(null))
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const finishQuiz = useCallback(() => {
    setQuizCompleted(true)
    setShowResult(true)
    
    // Calculate score and save to localStorage for results page
    const correctAnswers = answers.filter(
      (answer, index) => answer === quizQuestions[index].correctAnswer
    ).length
    const score = Math.round((correctAnswers / quizQuestions.length) * 100)
    
    localStorage.setItem('quizResult', JSON.stringify({
      score,
      correctAnswers,
      totalQuestions: quizQuestions.length,
      timeSpent: QUIZ_TIME - timeLeft,
      answers,
      timestamp: Date.now(),
    }))
  }, [answers, timeLeft])

  // Timer effect
  useEffect(() => {
    if (!quizStarted || quizCompleted) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          finishQuiz()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [quizStarted, quizCompleted, finishQuiz])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answerIndex
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(answers[currentQuestion + 1])
      setShowResult(false)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(answers[currentQuestion - 1])
      setShowResult(false)
    }
  }

  const handleCheckAnswer = () => {
    if (selectedAnswer !== null) {
      setShowResult(true)
    }
  }

  const handleFinishQuiz = () => {
    finishQuiz()
  }

  const startQuiz = () => {
    setQuizStarted(true)
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setAnswers(new Array(quizQuestions.length).fill(null))
    setShowResult(false)
    setTimeLeft(QUIZ_TIME)
    setQuizStarted(false)
    setQuizCompleted(false)
  }

  const question = quizQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100
  const answeredCount = answers.filter((a) => a !== null).length
  const correctCount = answers.filter((a, i) => a === quizQuestions[i].correctAnswer).length

  // Quiz not started yet - show start screen
  if (!quizStarted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-24 pb-12 flex items-center justify-center">
          <div className="max-w-lg mx-auto px-4 text-center animate-fade-in-up">
            <div className="w-24 h-24 rounded-2xl gradient-btn mx-auto mb-6 flex items-center justify-center">
              <Trophy className="w-12 h-12 text-primary-foreground" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Test Your <span className="gradient-text">Math Skills</span>?
            </h1>
            <p className="text-muted-foreground mb-8">
              This quiz contains {quizQuestions.length} questions. You have 5 minutes to complete it.
              Good luck!
            </p>
            <div className="flex flex-col gap-4">
              <button
                onClick={startQuiz}
                className="gradient-btn px-8 py-4 rounded-xl font-semibold text-primary-foreground flex items-center justify-center gap-2 mx-auto"
              >
                Start Quiz
                <ChevronRight className="w-5 h-5" />
              </button>
              <Link
                href="/tests"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                ← Back to Tests
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Quiz completed - show summary
  if (quizCompleted) {
    const score = Math.round((correctCount / quizQuestions.length) * 100)
    
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-24 pb-12 flex items-center justify-center">
          <div className="max-w-lg mx-auto px-4 text-center animate-fade-in-up">
            <div className="w-24 h-24 rounded-2xl gradient-btn mx-auto mb-6 flex items-center justify-center animate-pulse-glow">
              <Trophy className="w-12 h-12 text-primary-foreground" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Quiz Completed!
            </h1>
            <p className="text-6xl font-bold gradient-text mb-4">{score}%</p>
            <p className="text-muted-foreground mb-8">
              You got {correctCount} out of {quizQuestions.length} questions correct.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={restartQuiz}
                className="glass px-6 py-3 rounded-xl font-medium text-foreground flex items-center justify-center gap-2 hover:bg-muted/50 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
              <Link
                href="/results"
                className="gradient-btn px-6 py-3 rounded-xl font-medium text-primary-foreground flex items-center justify-center gap-2"
              >
                View Results
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Quiz Header */}
          <div className="glass rounded-2xl p-4 sm:p-6 mb-6 animate-fade-in-up">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                  Algebra & Geometry Quiz
                </h1>
                <p className="text-muted-foreground text-sm mt-1">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </p>
              </div>
              
              {/* Timer */}
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
                timeLeft <= 60 ? 'bg-red-500/20 text-red-400' : 'glass text-foreground'
              }`}>
                <Clock className="w-5 h-5" />
                <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Question Card */}
          <div className="gradient-border rounded-2xl p-6 sm:p-8 mb-6 animate-fade-in-up stagger-1">
            {/* Category Badge */}
            <span className="inline-block px-3 py-1 rounded-full glass text-xs font-medium text-primary mb-4">
              {question.category}
            </span>

            {/* Question */}
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-8 leading-relaxed">
              {question.question}
            </h2>

            {/* Answer Options */}
            <div className="grid gap-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correctAnswer
                const showCorrectWrong = showResult && isSelected
                
                let buttonClass = 'glass text-foreground hover:bg-muted/50 hover:border-primary/50'
                
                if (isSelected && !showResult) {
                  buttonClass = 'bg-primary/20 border-primary text-foreground'
                } else if (showResult && isCorrect) {
                  buttonClass = 'bg-green-500/20 border-green-500 text-green-400'
                } else if (showCorrectWrong && !isCorrect) {
                  buttonClass = 'bg-red-500/20 border-red-500 text-red-400'
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-xl border text-left font-medium transition-all duration-300 flex items-center justify-between ${buttonClass} ${
                      showResult ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-muted/50 flex items-center justify-center text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}
                    </span>
                    {showResult && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    )}
                    {showCorrectWrong && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in-up stagger-2">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="w-full sm:w-auto glass px-6 py-3 rounded-xl font-medium text-foreground flex items-center justify-center gap-2 hover:bg-muted/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {answeredCount} of {quizQuestions.length} answered
              </span>
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              {!showResult && selectedAnswer !== null && (
                <button
                  onClick={handleCheckAnswer}
                  className="flex-1 sm:flex-initial glass px-6 py-3 rounded-xl font-medium text-foreground flex items-center justify-center gap-2 hover:bg-muted/50 transition-all"
                >
                  Check Answer
                </button>
              )}
              
              {currentQuestion < quizQuestions.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="flex-1 sm:flex-initial gradient-btn px-6 py-3 rounded-xl font-medium text-primary-foreground flex items-center justify-center gap-2"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishQuiz}
                  className="flex-1 sm:flex-initial gradient-btn px-6 py-3 rounded-xl font-medium text-primary-foreground flex items-center justify-center gap-2"
                >
                  Finish Quiz
                  <Trophy className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator */}
          <div className="mt-8 glass rounded-2xl p-4 animate-fade-in-up stagger-3">
            <p className="text-sm text-muted-foreground mb-3">Question Navigator</p>
            <div className="flex flex-wrap gap-2">
              {quizQuestions.map((_, index) => {
                const isAnswered = answers[index] !== null
                const isCurrent = index === currentQuestion
                
                let dotClass = 'bg-muted/50 text-muted-foreground'
                if (isCurrent) {
                  dotClass = 'gradient-btn text-primary-foreground'
                } else if (isAnswered) {
                  dotClass = 'bg-primary/30 text-primary'
                }
                
                return (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentQuestion(index)
                      setSelectedAnswer(answers[index])
                      setShowResult(false)
                    }}
                    className={`w-10 h-10 rounded-lg font-medium text-sm transition-all duration-300 hover:scale-110 ${dotClass}`}
                  >
                    {index + 1}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
