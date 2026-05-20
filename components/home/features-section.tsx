'use client'

import { Clock, TrendingUp, Layers, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Clock,
    title: 'Quick Tests',
    description: 'Take short, focused quizzes that adapt to your skill level and available time.',
    gradient: 'from-primary to-primary/50',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description: 'Monitor your improvement over time with detailed analytics and insights.',
    gradient: 'from-secondary to-secondary/50',
  },
  {
    icon: Layers,
    title: 'Multiple Levels',
    description: 'From beginner to advanced, find challenges that match your current abilities.',
    gradient: 'from-chart-3 to-chart-3/50',
  },
  {
    icon: Sparkles,
    title: 'Smart Learning',
    description: 'AI-powered recommendations help you focus on areas that need improvement.',
    gradient: 'from-chart-5 to-chart-5/50',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-primary mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="gradient-text">MathQuiz</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our platform combines cutting-edge technology with proven learning methods 
            to help you master mathematics efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative gradient-border rounded-2xl p-6 hover:scale-105 transition-all duration-500 animate-fade-in-up stagger-${index + 1}`}
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 glass rounded-2xl px-8 py-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full gradient-btn flex items-center justify-center text-sm font-bold text-primary-foreground border-2 border-background"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="text-left">
              <p className="text-foreground font-medium">Join 10,000+ students</p>
              <p className="text-sm text-muted-foreground">Learning mathematics the smart way</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
