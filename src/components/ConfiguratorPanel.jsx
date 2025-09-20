import React from 'react'
import { Palette, DollarSign, Ruler } from 'lucide-react'
import Button from './ui/Button'
import Input from './ui/Input'
import useDesignStore from '../store/useDesignStore'

const ConfiguratorPanel = () => {
  const { currentDesign, setDesignProperty, setMaterial, generateRender, ui } = useDesignStore()

  const shapes = [
    { id: 'circular', name: 'Circular', icon: '○' },
    { id: 'square', name: 'Square', icon: '□' },
    { id: 'rectangular', name: 'Rectangular', icon: '▭' },
    { id: 'hexagonal', name: 'Hexagonal', icon: '⬡' },
  ]

  const styles = [
    { id: 'modern', name: 'Modern', description: 'Clean lines, contemporary materials' },
    { id: 'rustic', name: 'Rustic', description: 'Natural stone, traditional feel' },
    { id: 'industrial', name: 'Industrial', description: 'Metal and concrete elements' },
    { id: 'mediterranean', name: 'Mediterranean', description: 'Warm tones, decorative tiles' },
  ]

  const materials = {
    base: [
      { id: 'stone', name: 'Natural Stone', price: '$15-25/sq ft' },
      { id: 'brick', name: 'Fire Brick', price: '$8-12/sq ft' },
      { id: 'concrete', name: 'Concrete', price: '$5-10/sq ft' },
      { id: 'steel', name: 'Steel', price: '$20-30/sq ft' },
    ],
    ring: [
      { id: 'steel', name: 'Steel Ring', price: '$150-300' },
      { id: 'cast-iron', name: 'Cast Iron', price: '$200-400' },
      { id: 'ceramic', name: 'Ceramic Insert', price: '$100-200' },
    ],
    accent: [
      { id: 'none', name: 'None', price: '$0' },
      { id: 'tile', name: 'Decorative Tile', price: '$5-15/sq ft' },
      { id: 'copper', name: 'Copper Accents', price: '$10-20/linear ft' },
      { id: 'led', name: 'LED Lighting', price: '$100-300' },
    ],
  }

  const handleGenerateRender = async () => {
    await generateRender()
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-text-primary mb-4">
          Configure Your Fire Pit
        </h2>
        <p className="text-text-secondary">
          Customize every detail to match your vision and budget
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Shape Selection */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Ruler className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">Shape</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {shapes.map((shape) => (
              <button
                key={shape.id}
                onClick={() => setDesignProperty('firePitShape', shape.id)}
                className={`
                  p-4 rounded-md border-2 transition-all text-center
                  ${currentDesign.firePitShape === shape.id
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-200 hover:border-primary/50'
                  }
                `}
              >
                <div className="text-2xl mb-2">{shape.icon}</div>
                <div className="text-sm font-medium">{shape.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Style Selection */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">Style</h3>
          </div>
          
          <div className="space-y-3">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setDesignProperty('style', style.id)}
                className={`
                  w-full p-4 rounded-md border-2 transition-all text-left
                  ${currentDesign.style === style.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-primary/50'
                  }
                `}
              >
                <div className="font-medium text-text-primary">{style.name}</div>
                <div className="text-xs text-text-secondary mt-1">{style.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">Budget</h3>
          </div>
          
          <Input
            type="number"
            value={currentDesign.budget}
            onChange={(e) => setDesignProperty('budget', parseInt(e.target.value))}
            label="Maximum Budget ($)"
            placeholder="1500"
          />
          
          <div className="text-sm text-text-secondary">
            <p>Estimated range: ${Math.round(currentDesign.budget * 0.7)} - ${currentDesign.budget}</p>
          </div>
        </div>
      </div>

      {/* Material Selection */}
      <div className="mt-12 space-y-8">
        <h3 className="text-xl font-semibold text-text-primary">Materials</h3>
        
        {Object.entries(materials).map(([category, options]) => (
          <div key={category} className="space-y-3">
            <h4 className="font-medium text-text-primary capitalize">
              {category === 'base' ? 'Base Material' : 
               category === 'ring' ? 'Fire Ring' : 'Accent Features'}
            </h4>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {options.map((material) => (
                <button
                  key={material.id}
                  onClick={() => setMaterial(category, material.id)}
                  className={`
                    p-3 rounded-md border-2 transition-all text-left
                    ${currentDesign.materials[category] === material.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-primary/50'
                    }
                  `}
                >
                  <div className="font-medium text-text-primary text-sm">{material.name}</div>
                  <div className="text-xs text-text-secondary mt-1">{material.price}</div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Generate Button */}
      <div className="mt-12 text-center">
        <Button
          variant="accent"
          size="lg"
          onClick={handleGenerateRender}
          loading={ui.isGeneratingRender}
          className="min-w-[200px]"
        >
          {ui.isGeneratingRender ? 'Generating...' : 'Generate 3D Render'}
        </Button>
      </div>
    </div>
  )
}

export default ConfiguratorPanel