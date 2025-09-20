import React, { useRef, useState } from 'react'
import { Upload, Camera, X } from 'lucide-react'
import Button from './ui/Button'
import Input from './ui/Input'
import useDesignStore from '../store/useDesignStore'

const DesignUploader = () => {
  const fileInputRef = useRef(null)
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
  const { setUser, setUIState } = useDesignStore()

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0])
    }
  }

  const handleFiles = (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target.result)
        setUser({ backyardPhotoUrl: e.target.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    setUser({ backyardPhotoUrl: null })
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleContinue = () => {
    setUIState('currentStep', 'configure')
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-text-primary mb-4">
          Upload Your Backyard Photo
        </h2>
        <p className="text-text-secondary">
          Help us understand your space by uploading a photo of where you'd like your fire pit
        </p>
      </div>

      {!uploadedImage ? (
        <div
          className={`
            relative border-2 border-dashed rounded-lg p-8 text-center transition-all
            ${dragActive ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-primary'}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
            </div>
            
            <div>
              <p className="text-lg font-medium text-text-primary">
                Drop your image here, or click to browse
              </p>
              <p className="text-sm text-text-secondary mt-1">
                Supports JPG, PNG, GIF up to 10MB
              </p>
            </div>
            
            <Button variant="outline" size="sm">
              <Camera className="w-4 h-4 mr-2" />
              Choose File
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="relative rounded-lg overflow-hidden">
            <img
              src={uploadedImage}
              alt="Uploaded backyard"
              className="w-full h-80 object-cover"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 bg-surface rounded-full p-2 shadow-card hover:bg-gray-50"
            >
              <X className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
          
          <div className="text-center">
            <p className="text-text-primary font-medium mb-4">
              Perfect! We'll use this to create your custom design.
            </p>
            <Button variant="primary" size="lg" onClick={handleContinue}>
              Continue to Design Configuration
            </Button>
          </div>
        </div>
      )}

      <div className="mt-8 p-4 bg-primary/5 rounded-lg">
        <h3 className="font-medium text-text-primary mb-2">Pro Tips:</h3>
        <ul className="text-sm text-text-secondary space-y-1">
          <li>• Include the area where you want the fire pit</li>
          <li>• Show existing landscaping and structures</li>
          <li>• Take the photo during daylight for best results</li>
        </ul>
      </div>
    </div>
  )
}

export default DesignUploader