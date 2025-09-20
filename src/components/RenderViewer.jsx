import React from 'react'
import { Download, RotateCcw, ShoppingCart, FileText } from 'lucide-react'
import Button from './ui/Button'
import useDesignStore from '../store/useDesignStore'

const RenderViewer = () => {
  const { currentDesign, setUIState } = useDesignStore()

  const handlePurchase = () => {
    setUIState('currentStep', 'purchase')
  }

  const totalCost = currentDesign.materialList.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-text-primary mb-4">
          Your Custom Fire Pit Design
        </h2>
        <p className="text-text-secondary">
          Here's your personalized 3D render and material breakdown
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* 3D Render Display */}
        <div className="space-y-4">
          <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center relative overflow-hidden">
            {currentDesign.renderUrl ? (
              <img 
                src={currentDesign.renderUrl} 
                alt="Fire pit render"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center">
                <div className="text-8xl mb-4">🔥</div>
                <p className="text-text-secondary">3D Render Preview</p>
              </div>
            )}
            
            {/* Render Controls */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button className="bg-surface/90 p-2 rounded-md shadow-sm hover:bg-surface">
                <RotateCcw className="w-4 h-4 text-text-primary" />
              </button>
              <button className="bg-surface/90 p-2 rounded-md shadow-sm hover:bg-surface">
                <Download className="w-4 h-4 text-text-primary" />
              </button>
            </div>
          </div>
          
          {/* Design Summary */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="font-semibold text-text-primary mb-4">Design Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Shape:</span>
                <span className="ml-2 capitalize">{currentDesign.firePitShape}</span>
              </div>
              <div>
                <span className="text-text-secondary">Style:</span>
                <span className="ml-2 capitalize">{currentDesign.style}</span>
              </div>
              <div>
                <span className="text-text-secondary">Base Material:</span>
                <span className="ml-2 capitalize">{currentDesign.materials.base.replace('-', ' ')}</span>
              </div>
              <div>
                <span className="text-text-secondary">Fire Ring:</span>
                <span className="ml-2 capitalize">{currentDesign.materials.ring.replace('-', ' ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Material List & Pricing */}
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Material List
            </h3>
            
            <div className="space-y-3">
              {currentDesign.materialList.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <div className="font-medium text-text-primary">{item.item}</div>
                    <div className="text-sm text-text-secondary">Qty: {item.quantity}</div>
                  </div>
                  <div className="font-medium text-text-primary">${item.price}</div>
                </div>
              ))}
              
              <div className="pt-3 border-t-2 border-primary/20">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-text-primary">Total Materials:</div>
                  <div className="font-bold text-xl text-primary">${totalCost}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Installation Guide Preview */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="font-semibold text-text-primary mb-4">Installation Guide</h3>
            <div className="space-y-2 text-sm text-text-secondary">
              <div className="flex items-start gap-2">
                <span className="font-medium text-primary">1.</span>
                <span>Excavate area to 6" depth and level base</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-medium text-primary">2.</span>
                <span>Install gravel base and compact thoroughly</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-medium text-primary">3.</span>
                <span>Begin laying base materials in circular pattern</span>
              </div>
              <div className="text-xs text-accent mt-3">
                + 12 more detailed steps included with purchase
              </div>
            </div>
          </div>

          {/* Purchase Options */}
          <div className="space-y-4">
            <div className="bg-accent/5 rounded-lg p-6 border border-accent/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-text-primary">Core Package</h4>
                  <p className="text-sm text-text-secondary">3D renders, material list, installation guide</p>
                </div>
                <div className="text-2xl font-bold text-accent">$149</div>
              </div>
              
              <Button 
                variant="accent" 
                size="lg" 
                className="w-full" 
                onClick={handlePurchase}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Purchase Design Package
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">
                Or upgrade to premium features:
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>+ Contractor Matching</span>
                  <span className="font-medium">$299</span>
                </div>
                <div className="flex justify-between">
                  <span>+ Smart Feature Integration</span>
                  <span className="font-medium">$499</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RenderViewer