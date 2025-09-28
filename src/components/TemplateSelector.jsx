import React from 'react'
import { Check } from 'lucide-react'

const templates = [
  {
    templateId: '1',
    name: 'Modern Business',
    previewUrl: '/template-1.jpg',
    tags: ['business', 'clean', 'modern'],
    description: 'Clean and professional style perfect for business content'
  },
  {
    templateId: '2',
    name: 'Creative Flow',
    previewUrl: '/template-2.jpg',
    tags: ['creative', 'dynamic', 'colorful'],
    description: 'Dynamic and colorful template for creative content'
  },
  {
    templateId: '3',
    name: 'Minimal Tech',
    previewUrl: '/template-3.jpg',
    tags: ['minimal', 'tech', 'sleek'],
    description: 'Minimalist design with tech-focused elements'
  },
  {
    templateId: '4',
    name: 'Social Media',
    previewUrl: '/template-4.jpg',
    tags: ['social', 'trendy', 'mobile'],
    description: 'Optimized for social media platforms and mobile viewing'
  }
]

const TemplateSelector = ({ selectedTemplate, onSelectTemplate, disabled }) => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4">Choose Template</h3>
      <p className="text-text-secondary text-sm mb-4">
        Select a template or let AI choose the best one for your content
      </p>
      
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onSelectTemplate(null)}
          disabled={disabled}
          className={`p-4 border-2 border-dashed rounded-lg transition-colors ${
            selectedTemplate === null
              ? 'border-primary bg-primary/5'
              : 'border-gray-300 hover:border-gray-400'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-xl">🤖</span>
            </div>
            <span className="text-sm font-medium">AI Auto-Select</span>
            {selectedTemplate === null && (
              <Check className="w-4 h-4 text-primary mx-auto mt-1" />
            )}
          </div>
        </button>
        
        {templates.map((template) => (
          <button
            key={template.templateId}
            onClick={() => onSelectTemplate(template)}
            disabled={disabled}
            className={`relative p-3 border-2 rounded-lg transition-colors text-left ${
              selectedTemplate?.templateId === template.templateId
                ? 'border-primary bg-primary/5'
                : 'border-gray-200 hover:border-gray-300'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="aspect-video bg-gray-200 rounded mb-2 flex items-center justify-center">
              <span className="text-xs text-gray-500">Preview</span>
            </div>
            <h4 className="font-medium text-sm">{template.name}</h4>
            <p className="text-xs text-text-secondary mt-1">{template.description}</p>
            {selectedTemplate?.templateId === template.templateId && (
              <Check className="w-4 h-4 text-primary absolute top-2 right-2" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector