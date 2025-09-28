import React, { useState } from 'react'
import { Upload, Palette, Type, Save } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const BrandingSettings = () => {
  const { user, updateBrandSettings } = useUser()
  const [formData, setFormData] = useState({
    logoUrl: user.brandSettings.logoUrl,
    primaryColor: user.brandSettings.colors.primary,
    secondaryColor: user.brandSettings.colors.secondary,
    headingFont: user.brandSettings.fonts.heading,
    bodyFont: user.brandSettings.fonts.body
  })

  const [isSaving, setIsSaving] = useState(false)

  const fonts = [
    'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 
    'Poppins', 'Source Sans Pro', 'Nunito', 'Raleway', 'Ubuntu'
  ]

  const handleSave = async () => {
    setIsSaving(true)
    
    // Simulate saving
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    updateBrandSettings({
      logoUrl: formData.logoUrl,
      colors: {
        primary: formData.primaryColor,
        secondary: formData.secondaryColor
      },
      fonts: {
        heading: formData.headingFont,
        body: formData.bodyFont
      }
    })
    
    setIsSaving(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-text-primary">Branding Settings</h2>
        <p className="text-text-secondary mt-1">Customize your brand identity for all videos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Logo</span>
            </h3>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {formData.logoUrl ? (
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-gray-200 rounded mx-auto"></div>
                    <p className="text-sm text-text-secondary">Logo uploaded</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                    <p className="text-sm text-text-secondary">Click to upload logo</p>
                    <p className="text-xs text-text-secondary">PNG, JPG up to 2MB</p>
                  </div>
                )}
              </div>
              
              <input
                type="url"
                placeholder="Or enter logo URL"
                value={formData.logoUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, logoUrl: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Palette className="w-5 h-5" />
              <span>Colors</span>
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Primary Color
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: e.target.value }))}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: e.target.value }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Secondary Color
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="color"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                    className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formData.secondaryColor}
                    onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Type className="w-5 h-5" />
              <span>Typography</span>
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Heading Font
                </label>
                <select
                  value={formData.headingFont}
                  onChange={(e) => setFormData(prev => ({ ...prev, headingFont: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {fonts.map(font => (
                    <option key={font} value={font}>{font}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Body Font
                </label>
                <select
                  value={formData.bodyFont}
                  onChange={(e) => setFormData(prev => ({ ...prev, bodyFont: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {fonts.map(font => (
                    <option key={font} value={font}>{font}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Preview</h3>
            <div 
              className="p-4 rounded-lg border"
              style={{ 
                backgroundColor: formData.primaryColor + '10',
                borderColor: formData.primaryColor + '30'
              }}
            >
              <h4 
                className="text-lg font-semibold mb-2"
                style={{ 
                  color: formData.primaryColor,
                  fontFamily: formData.headingFont
                }}
              >
                Sample Heading
              </h4>
              <p 
                className="text-text-secondary"
                style={{ fontFamily: formData.bodyFont }}
              >
                This is how your brand styling will appear in videos. Your logo, colors, and fonts will be consistently applied across all generated content.
              </p>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full btn-primary py-3 flex items-center justify-center space-x-2"
          >
            <Save className={`w-5 h-5 ${isSaving ? 'animate-spin' : ''}`} />
            <span>{isSaving ? 'Saving...' : 'Save Brand Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BrandingSettings