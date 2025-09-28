import React, { useState } from 'react'
import { ArrowLeft, Wand2, Settings } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'
import { useUser } from '../contexts/UserContext'
import TemplateSelector from './TemplateSelector'
import AspectRatioSelector from './AspectRatioSelector'

const NewProject = ({ onBack }) => {
  const { createProject, generateVideo } = useProject()
  const { user } = useUser()
  const [projectName, setProjectName] = useState('')
  const [scriptText, setScriptText] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    if (!projectName.trim() || !scriptText.trim()) {
      alert('Please fill in all required fields')
      return
    }

    setIsGenerating(true)
    const project = createProject({
      projectName: projectName.trim(),
      scriptText: scriptText.trim(),
      templateId: selectedTemplate?.templateId,
      aspectRatio,
    })

    try {
      await generateVideo(project.projectId)
      onBack()
    } catch (error) {
      console.error('Generation failed:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="btn-outline p-2"
          disabled={isGenerating}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">New Project</h2>
          <p className="text-text-secondary mt-1">Create a stunning video from your script</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Project Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Project Name *
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Enter your project name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  disabled={isGenerating}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Script Text *
                </label>
                <textarea
                  value={scriptText}
                  onChange={(e) => setScriptText(e.target.value)}
                  placeholder="Enter your script here. The AI will automatically generate a video based on your text..."
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  disabled={isGenerating}
                />
                <div className="flex justify-between mt-2 text-sm text-text-secondary">
                  <span>{scriptText.length} characters</span>
                  <span>Recommended: 200-1000 characters</span>
                </div>
              </div>
            </div>
          </div>

          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelectTemplate={setSelectedTemplate}
            disabled={isGenerating}
          />
        </div>

        <div className="space-y-6">
          <AspectRatioSelector
            selectedRatio={aspectRatio}
            onSelectRatio={setAspectRatio}
            disabled={isGenerating}
          />

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Brand Settings</span>
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Logo:</span>
                <span className="text-text-primary">
                  {user.brandSettings.logoUrl ? 'Uploaded' : 'None'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Primary Color:</span>
                <div 
                  className="w-4 h-4 rounded border"
                  style={{ backgroundColor: user.brandSettings.colors.primary }}
                />
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Font:</span>
                <span className="text-text-primary">{user.brandSettings.fonts.heading}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !projectName.trim() || !scriptText.trim()}
            className="w-full btn-primary py-3 flex items-center justify-center space-x-2"
          >
            <Wand2 className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating Video...' : 'Generate Video'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default NewProject