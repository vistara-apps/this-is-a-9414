import React, { createContext, useContext, useState } from 'react'

const ProjectContext = createContext()

export const useProject = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([
    {
      projectId: '1',
      userId: '1',
      scriptText: 'Welcome to ScriptSpark! Transform your ideas into stunning videos.',
      projectName: 'Demo Video',
      status: 'complete',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      videoUrl: '/demo-video.mp4'
    }
  ])

  const [currentProject, setCurrentProject] = useState(null)

  const createProject = (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: '1',
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      videoUrl: null,
      ...projectData
    }
    setProjects(prev => [...prev, newProject])
    setCurrentProject(newProject)
    return newProject
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => 
      p.projectId === projectId 
        ? { ...p, ...updates, updatedAt: new Date().toISOString() }
        : p
    ))
    if (currentProject?.projectId === projectId) {
      setCurrentProject(prev => ({ ...prev, ...updates }))
    }
  }

  const generateVideo = async (projectId) => {
    updateProject(projectId, { status: 'generating' })
    
    // Simulate video generation
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    updateProject(projectId, { 
      status: 'complete',
      videoUrl: `/generated-video-${projectId}.mp4`
    })
  }

  return (
    <ProjectContext.Provider value={{
      projects,
      currentProject,
      setCurrentProject,
      createProject,
      updateProject,
      generateVideo
    }}>
      {children}
    </ProjectContext.Provider>
  )
}