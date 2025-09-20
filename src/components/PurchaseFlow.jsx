import React, { useState } from 'react'
import { CreditCard, Lock, CheckCircle } from 'lucide-react'
import Button from './ui/Button'
import Input from './ui/Input'
import Modal from './ui/Modal'
import useDesignStore from '../store/useDesignStore'

const PurchaseFlow = () => {
  const [selectedPackage, setSelectedPackage] = useState('core')
  const [paymentForm, setPaymentForm] = useState({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    zipCode: '',
  })
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const { setUIState, resetDesign } = useDesignStore()

  const packages = {
    core: {
      name: 'Core Package',
      price: 149,
      features: [
        'High-resolution 3D renders (5 angles)',
        'Detailed material list with quantities',
        'Step-by-step installation guide',
        'Maintenance recommendations',
        'Digital download access',
      ],
    },
    contractor: {
      name: 'Contractor Package',
      price: 299,
      features: [
        'Everything in Core Package',
        'Pre-vetted contractor matching',
        'Project timeline planning',
        'Quality assurance checklist',
        'Direct contractor communication',
      ],
    },
    smart: {
      name: 'Smart Integration Package',
      price: 499,
      features: [
        'Everything in Contractor Package',
        'Smart home integration guide',
        'Automated ignition system specs',
        'LED lighting design',
        'App connectivity setup',
        'Voice control integration',
      ],
    },
  }

  const handleInputChange = (field, value) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsProcessing(false)
    setShowSuccessModal(true)
  }

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false)
    resetDesign()
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-text-primary mb-4">
          Complete Your Purchase
        </h2>
        <p className="text-text-secondary">
          Choose your package and get instant access to your custom fire pit design
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Package Selection */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-semibold text-text-primary">Select Package</h3>
          
          <div className="space-y-4">
            {Object.entries(packages).map(([key, pkg]) => (
              <div
                key={key}
                className={`
                  p-6 rounded-lg border-2 cursor-pointer transition-all
                  ${selectedPackage === key
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-primary/50'
                  }
                `}
                onClick={() => setSelectedPackage(key)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-semibold text-text-primary">{pkg.name}</h4>
                    {key === 'smart' && (
                      <span className="inline-block bg-accent text-white text-xs px-2 py-1 rounded-full mt-1">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="text-2xl font-bold text-primary">${pkg.price}</div>
                </div>
                
                <ul className="space-y-2 text-sm text-text-secondary">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Form */}
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Payment Details
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="email"
                placeholder="your@email.com"
                value={paymentForm.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                label="Email Address"
                required
              />
              
              <Input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={paymentForm.cardNumber}
                onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                label="Card Number"
                required
              />
              
              <div className="grid grid-cols-2 gap-3">
                <Input
                  type="text"
                  placeholder="MM/YY"
                  value={paymentForm.expiryDate}
                  onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                  label="Expiry Date"
                  required
                />
                <Input
                  type="text"
                  placeholder="123"
                  value={paymentForm.cvv}
                  onChange={(e) => handleInputChange('cvv', e.target.value)}
                  label="CVV"
                  required
                />
              </div>
              
              <Input
                type="text"
                placeholder="John Doe"
                value={paymentForm.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                label="Cardholder Name"
                required
              />
              
              <Input
                type="text"
                placeholder="12345"
                value={paymentForm.zipCode}
                onChange={(e) => handleInputChange('zipCode', e.target.value)}
                label="ZIP Code"
                required
              />
              
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-text-secondary">Total:</span>
                  <span className="text-2xl font-bold text-primary">
                    ${packages[selectedPackage].price}
                  </span>
                </div>
                
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={isProcessing}
                  disabled={!paymentForm.email || !paymentForm.cardNumber}
                >
                  <Lock className="w-4 h-4 mr-2" />
                  {isProcessing ? 'Processing...' : 'Complete Purchase'}
                </Button>
              </div>
            </form>
            
            <div className="mt-4 text-xs text-text-secondary text-center">
              <p className="flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" />
                Secured by 256-bit SSL encryption
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        title="Purchase Successful!"
        showActions={false}
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-accent" />
          </div>
          
          <div>
            <p className="text-text-primary font-medium mb-2">
              Thank you for your purchase!
            </p>
            <p className="text-text-secondary text-sm">
              Your {packages[selectedPackage].name} is ready for download. 
              Check your email for access links and next steps.
            </p>
          </div>
          
          <Button variant="primary" onClick={handleSuccessModalClose}>
            Start New Design
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default PurchaseFlow