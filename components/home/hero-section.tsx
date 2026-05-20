'use client'

import Link from 'next/link'
import { ArrowRight, Play, TrendingUp, Users, Award, BarChart3 } from 'lucide-react'

const floatingSymbols = [
  { symbol: 'π', top: '15%', left: '10%', delay: '0s' },
  { symbol: '∑', top: '25%', right: '15%', delay: '1s' },
  { symbol: '∫', bottom: '30%', left: '8%', delay: '2s' },
  { symbol: '√', top: '60%', right: '10%', delay: '1.5s' },
  { symbol: 'Δ', bottom: '20%', right: '20%', delay: '0.5s' },
  { symbol: '∞', top: '40%', left: '15%', delay: '2.5s' },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card">
        {/* Glowing circles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-glow" style={{ animationDelay: '1.5s' }} />
        
        {/* Floating math symbols */}
        {floatingSymbols.map((item, i) => (
          <span
            key={i}
            className="absolute text-4xl md:text-6xl text-primary/10 font-bold animate-float select-none"
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              bottom: item.bottom,
              animationDelay: item.delay,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">New: AI-Powered Learning Path</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-foreground">Master </span>
              <span className="gradient-text">Mathematics</span>
              <br />
              <span className="text-foreground">Online</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-lg mb-8">
              Interactive quizzes with instant results and modern learning experience. 
              Track your progress and improve your skills with adaptive testing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quiz"
                className="gradient-btn px-8 py-4 rounded-xl font-semibold text-primary-foreground flex items-center justify-center gap-2 group"
              >
                Start Quiz
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/tests"
                className="glass px-8 py-4 rounded-xl font-semibold text-foreground flex items-center justify-center gap-2 hover:bg-muted/50 transition-all duration-300"
              >
                <Play className="w-4 h-4" />
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border/50">
              <div className="animate-fade-in-up stagger-1">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">10K+</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div className="animate-fade-in-up stagger-2">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">500+</p>
                <p className="text-sm text-muted-foreground">Quiz Questions</p>
              </div>
              <div className="animate-fade-in-up stagger-3">
                <p className="text-2xl sm:text-3xl font-bold gradient-text">95%</p>
                <p className="text-sm text-muted-foreground">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative animate-fade-in-up stagger-2">
            {/* Main Dashboard Card */}
            <div className="relative gradient-border rounded-2xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Weekly Progress</p>
                  <p className="text-2xl font-bold text-foreground">87.5%</p>
                </div>
                <div className="w-12 h-12 rounded-xl gradient-btn flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              
              {/* Progress bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Algebra</span>
                    <span className="text-foreground font-medium">92%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-[92%] bg-gradient-to-r from-primary to-secondary rounded-full animate-progress" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Geometry</span>
                    <span className="text-foreground font-medium">78%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-primary to-secondary rounded-full animate-progress" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Logic</span>
                    <span className="text-foreground font-medium">85%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-primary to-secondary rounded-full animate-progress" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 glass rounded-xl p-4 animate-float shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Award className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Achievement</p>
                  <p className="text-sm font-semibold text-foreground">Math Master</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 animate-float-delayed shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Online Now</p>
                  <p className="text-sm font-semibold text-foreground">2,847 Students</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-8 glass rounded-xl p-3 animate-float shadow-xl" style={{ animationDelay: '1s' }}>
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
