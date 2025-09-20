import React from 'react'
import Button from './ui/Button'
import useDesignStore from '../store/useDesignStore'

const HeroSection = () => {
  const { setUIState } = useDesignStore()

  const handleGetStarted = () => {
    setUIState('currentStep', 'upload')
  }

  return (
    <div className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl font-bold text-text-primary leading-tight">
              Design Your Dream <span className="text-accent">Fire Pit</span>
            </h1>
            <p className="text-xl text-text-secondary leading-7">
              Visualize it instantly, get expert recommendations, and build it with confidence. 
              From concept to completion in minutes.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-text-primary">AI-powered 3D visualization</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-text-primary">Custom material recommendations</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-text-primary">Step-by-step installation guides</span>
              </div>
            </div>
            
            <Button 
              variant="accent" 
              size="lg" 
              onClick={handleGetStarted}
              className="animate-pulse"
            >
              Start Designing Now
            </Button>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
              <div className="text-6xl">🔥</div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-surface rounded-lg shadow-card p-4">
              <div className="text-sm font-medium text-text-primary">Preview Available</div>
              <div className="text-xs text-text-secondary">3D Render Ready</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection