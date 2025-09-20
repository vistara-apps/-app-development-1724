import React from 'react'
import { Eye, Palette, FileText, Users, Zap } from 'lucide-react'
import NavHeader from './components/NavHeader'
import HeroSection from './components/HeroSection'
import DesignUploader from './components/DesignUploader'
import ConfiguratorPanel from './components/ConfiguratorPanel'
import RenderViewer from './components/RenderViewer'
import PurchaseFlow from './components/PurchaseFlow'
import FeatureCard from './components/FeatureCard'
import useDesignStore from './store/useDesignStore'

function App() {
  const { ui } = useDesignStore()

  const renderCurrentStep = () => {
    switch (ui.currentStep) {
      case 'upload':
        return <DesignUploader />
      case 'configure':
        return <ConfiguratorPanel />
      case 'render':
        return <RenderViewer />
      case 'purchase':
        return <PurchaseFlow />
      default:
        return <HeroSection />
    }
  }

  const features = [
    {
      icon: <Eye className="w-6 h-6 text-primary" />,
      title: "3D Visualization",
      description: "See your fire pit design in stunning 3D renders from multiple angles before you build."
    },
    {
      icon: <Palette className="w-6 h-6 text-primary" />,
      title: "Smart Recommendations",
      description: "AI-powered suggestions for materials and styles that complement your space and budget."
    },
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "Installation Guides",
      description: "Step-by-step instructions and material lists to build with confidence."
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Contractor Matching",
      description: "Connect with pre-vetted local professionals for expert installation."
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Smart Integration",
      description: "Add modern features like automated ignition and smart lighting controls."
    },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {ui.currentStep !== 'home' && <NavHeader />}
      
      <main>
        {ui.currentStep === 'home' ? (
          <>
            <HeroSection />
            
            {/* Features Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-3xl font-semibold text-text-primary mb-4">
                    Everything You Need to Build Your Dream Fire Pit
                  </h2>
                  <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                    From design to completion, our comprehensive platform guides you through every step of creating the perfect outdoor centerpiece.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {features.slice(0, 3).map((feature, index) => (
                    <FeatureCard
                      key={index}
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                      variant="iconTop"
                    />
                  ))}
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
                  {features.slice(3).map((feature, index) => (
                    <FeatureCard
                      key={index + 3}
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                      variant="iconLeft"
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="py-8">
            {renderCurrentStep()}
          </div>
        )}
      </main>
      
      {ui.currentStep === 'home' && (
        <footer className="bg-text-primary text-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="text-2xl">🔥</div>
              <h3 className="text-xl font-bold">FirepitCraft</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Design your dream fire pit, visualize it instantly, and build it with confidence.
            </p>
            <p className="text-sm text-gray-400">
              © 2024 FirepitCraft. All rights reserved.
            </p>
          </div>
        </footer>
      )}
    </div>
  )
}

export default App