import React from 'react'

const FeatureCard = ({ icon, title, description, variant = 'iconLeft' }) => {
  if (variant === 'iconTop') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card text-center">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-text-secondary">{description}</p>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card flex gap-4">
      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-text-secondary">{description}</p>
      </div>
    </div>
  )
}

export default FeatureCard