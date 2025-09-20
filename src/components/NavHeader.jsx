import React from 'react'
import { Flame } from 'lucide-react'
import useDesignStore from '../store/useDesignStore'

const NavHeader = () => {
  const { ui } = useDesignStore()

  const steps = [
    { id: 'upload', label: 'Upload Photo' },
    { id: 'configure', label: 'Configure Design' },
    { id: 'render', label: 'View Render' },
    { id: 'purchase', label: 'Purchase' },
  ]

  const currentStepIndex = steps.findIndex(step => step.id === ui.currentStep)

  return (
    <header className="bg-surface shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Flame className="w-8 h-8 text-accent" />
            <h1 className="text-xl font-bold text-text-primary">FirepitCraft</h1>
          </div>
          
          {/* Progress Steps */}
          <div className="hidden md:flex items-center gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium
                  ${index <= currentStepIndex 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-text-secondary'
                  }
                `}>
                  {index + 1}
                </div>
                <span className={`
                  ml-2 text-sm font-medium
                  ${index <= currentStepIndex ? 'text-text-primary' : 'text-text-secondary'}
                `}>
                  {step.label}
                </span>
                {index < steps.length - 1 && (
                  <div className={`
                    w-12 h-0.5 mx-4
                    ${index < currentStepIndex ? 'bg-primary' : 'bg-gray-200'}
                  `} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

export default NavHeader