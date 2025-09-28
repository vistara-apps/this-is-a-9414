import React, { useState } from 'react'
import { Search, Filter, Play } from 'lucide-react'

const templates = [
  {
    templateId: '1',
    name: 'Modern Business',
    previewUrl: '/template-1.jpg',
    tags: ['business', 'clean', 'modern'],
    category: 'Business'
  },
  {
    templateId: '2',
    name: 'Creative Flow',
    previewUrl: '/template-2.jpg',
    tags: ['creative', 'dynamic', 'colorful'],
    category: 'Creative'
  },
  {
    templateId: '3',
    name: 'Minimal Tech',
    previewUrl: '/template-3.jpg',
    tags: ['minimal', 'tech', 'sleek'],
    category: 'Technology'
  },
  {
    templateId: '4',
    name: 'Social Media',
    previewUrl: '/template-4.jpg',
    tags: ['social', 'trendy', 'mobile'],
    category: 'Social'
  },
  {
    templateId: '5',
    name: 'Educational',
    previewUrl: '/template-5.jpg',
    tags: ['education', 'clear', 'informative'],
    category: 'Education'
  },
  {
    templateId: '6',
    name: 'Travel Adventure',
    previewUrl: '/template-6.jpg',
    tags: ['travel', 'adventure', 'dynamic'],
    category: 'Travel'
  }
]

const categories = ['All', 'Business', 'Creative', 'Technology', 'Social', 'Education', 'Travel']

const Templates = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-text-primary">Templates</h2>
        <p className="text-text-secondary mt-1">Choose from professionally designed video templates</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.templateId} className="card overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="aspect-video bg-gray-200 flex items-center justify-center relative overflow-hidden">
              <span className="text-gray-500">Template Preview</span>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <button className="opacity-0 group-hover:opacity-100 transition-opacity btn-primary p-2 rounded-full">
                  <Play className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-text-primary">{template.name}</h3>
                <span className="text-xs bg-gray-100 text-text-secondary px-2 py-1 rounded">
                  {template.category}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-3">
                {template.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-accent/10 text-accent px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <button className="w-full btn-outline py-2 text-sm">
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No templates found</h3>
          <p className="text-text-secondary">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default Templates