import React from 'react'
import { Plus, Play, Clock, CheckCircle } from 'lucide-react'
import { useProject } from '../contexts/ProjectContext'

const Dashboard = ({ onNewProject }) => {
  const { projects } = useProject()

  const getStatusIcon = (status) => {
    switch (status) {
      case 'complete':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'generating':
        return <Clock className="w-5 h-5 text-yellow-500 animate-spin" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'complete':
        return 'Complete'
      case 'generating':
        return 'Generating...'
      case 'draft':
        return 'Draft'
      default:
        return 'Unknown'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-text-primary">Dashboard</h2>
          <p className="text-text-secondary mt-1">Manage your video projects</p>
        </div>
        <button
          onClick={onNewProject}
          className="btn-primary px-4 py-2 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.projectId} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-semibold text-text-primary">{project.projectName}</h3>
              {getStatusIcon(project.status)}
            </div>
            
            <p className="text-text-secondary text-sm mb-4 line-clamp-3">
              {project.scriptText}
            </p>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-secondary">
                {getStatusText(project.status)}
              </span>
              {project.status === 'complete' && (
                <button className="btn-outline px-3 py-1 flex items-center space-x-1">
                  <Play className="w-3 h-3" />
                  <span>Preview</span>
                </button>
              )}
            </div>
          </div>
        ))}
        
        {projects.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-text-primary mb-2">No projects yet</h3>
            <p className="text-text-secondary mb-4">Create your first video project to get started</p>
            <button onClick={onNewProject} className="btn-primary px-6 py-2">
              Create Project
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard