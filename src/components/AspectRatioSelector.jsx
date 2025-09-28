import React from 'react'
import { Smartphone, Monitor, Square } from 'lucide-react'

const aspectRatios = [
  {
    ratio: '16:9',
    label: 'YouTube',
    icon: Monitor,
    description: 'Perfect for YouTube and desktop viewing'
  },
  {
    ratio: '9:16',
    label: 'TikTok/Reels',
    icon: Smartphone,
    description: 'Optimized for TikTok, Instagram Reels, YouTube Shorts'
  },
  {
    ratio: '1:1',
    label: 'Square',
    icon: Square,
    description: 'Great for Instagram posts and feeds'
  }
]

const AspectRatioSelector = ({ selectedRatio, onSelectRatio, disabled }) => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4">Aspect Ratio</h3>
      <p className="text-text-secondary text-sm mb-4">
        Choose the format for your target platform
      </p>
      
      <div className="space-y-3">
        {aspectRatios.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.ratio}
              onClick={() => onSelectRatio(item.ratio)}
              disabled={disabled}
              className={`w-full p-3 border rounded-lg text-left transition-colors ${
                selectedRatio === item.ratio
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-5 h-5 text-text-secondary" />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{item.ratio}</span>
                    <span className="text-sm text-text-secondary">•</span>
                    <span className="text-sm text-text-secondary">{item.label}</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-1">{item.description}</p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default AspectRatioSelector