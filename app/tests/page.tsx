'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Search, Calculator, Shapes, Brain, Clock, BarChart, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const categories = ['All', 'Algebra', 'Geometry', 'Logic']

const tests = [
  {
    id: 1,
    title: 'Algebra Basics',
    category: 'Algebra',
    icon: Calculator,
    questions: 10,
    difficulty: 'Easy',
    duration: 5,
    color: 'from-primary to-primary/50',
    description: 'Learn fundamental algebraic concepts and equations.',
  },
  {
    id: 2,
    title: 'Linear Equations',
    category: 'Algebra',
    icon: Calculator,
    questions: 15,
    difficulty: 'Medium',
    duration: 10,
    color: 'from-primary to-secondary',
    description: 'Solve linear equations and systems of equations.',
  },
  {
    id: 3,
    title: 'Quadratic Functions',
    category: 'Algebra',
    icon: Calculator,
    questions: 12,
    difficulty: 'Hard',
    duration: 15,
    color: 'from-chart-5 to-primary',
    description: 'Master quadratic equations and their graphs.',
  },
  {
    id: 4,
    title: 'Basic Shapes',
    category: 'Geometry',
    icon: Shapes,
    questions: 10,
    difficulty: 'Easy',
    duration: 5,
    color: 'from-secondary to-secondary/50',
    description: 'Identify and calculate properties of basic shapes.',
  },
  {
    id: 5,
    title: 'Triangles & Angles',
    category: 'Geometry',
    icon: Shapes,
    questions: 12,
    difficulty: 'Medium',
    duration: 8,
    color: 'from-secondary to-chart-3',
    description: 'Explore triangle properties and angle relationships.',
  },
  {
    id: 6,
    title: 'Circle Theorems',
    category: 'Geometry',
    icon: Shapes,
    questions: 15,
    difficulty: 'Hard',
    duration: 12,
    color: 'from-chart-3 to-secondary',
    description: 'Advanced circle theorems and applications.',
  },
  {
    id: 7,
    title: 'Logic Puzzles',
    category: 'Logic',
    icon: Brain,
    questions: 8,
    difficulty: 'Easy',
    duration: 6,
    color: 'from-chart-3 to-chart-3/50',
    description: 'Fun logical puzzles to sharpen your mind.',
  },
  {
    id: 8,
    title: 'Deductive Reasoning',
    category: 'Logic',
    icon: Brain,
    questions: 10,
    difficulty: 'Medium',
    duration: 10,
    color: 'from-chart-3 to-primary',
    description: 'Apply deductive reasoning to solve problems.',
  },
  {
    id: 9,
    title: 'Advanced Logic',
    category: 'Logic',
    icon: Brain,
    questions: 12,
    difficulty: 'Hard',
    duration: 15,
    color: 'from-primary to-chart-3',
    description: 'Complex logical reasoning and proofs.',
  },
]

const difficultyColors = {
  Easy: 'bg-green-500/20 text-green-400',
  Medium: 'bg-yellow-500/20 text-yellow-400',
  Hard: 'bg-red-500/20 text-red-400',
}

export default function TestsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredTests = tests.filter((test) => {
    const matchesSearch = test.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || test.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <span className="inline-block px-4 py-2 rounded-full glass text-sm text-primary mb-4">
              Test Library
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Choose Your <span className="gradient-text">Math Test</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select from our collection of carefully crafted mathematics tests 
              designed to challenge and improve your skills.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-up stagger-1">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tests..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl glass border-0 bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            {/* Category Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-3 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === category
                      ? 'gradient-btn text-primary-foreground'
                      : 'glass text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Tests Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTests.map((test, index) => (
              <div
                key={test.id}
                className={`group gradient-border rounded-2xl p-6 hover:scale-[1.02] transition-all duration-500 animate-fade-in-up stagger-${(index % 6) + 1}`}
              >
                {/* Hover effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  {/* Icon and Category */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${test.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <test.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[test.difficulty as keyof typeof difficultyColors]}`}>
                      {test.difficulty}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {test.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {test.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-5 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <BarChart className="w-4 h-4" />
                      <span>{test.questions} Questions</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{test.duration} Min</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/quiz?test=${test.id}`}
                    className="w-full gradient-btn py-3 rounded-xl font-medium text-primary-foreground flex items-center justify-center gap-2 group/btn"
                  >
                    Start Quiz
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredTests.length === 0 && (
            <div className="text-center py-16 animate-fade-in-up">
              <div className="w-20 h-20 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No tests found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
