import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import NewProject from './components/NewProject'
import Templates from './components/Templates'
import BrandingSettings from './components/BrandingSettings'
import { UserProvider } from './contexts/UserContext'
import { ProjectProvider } from './contexts/ProjectContext'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNewProject={() => setActiveView('new-project')} />
      case 'new-project':
        return <NewProject onBack={() => setActiveView('dashboard')} />
      case 'templates':
        return <Templates />
      case 'branding':
        return <BrandingSettings />
      default:
        return <Dashboard onNewProject={() => setActiveView('new-project')} />
    }
  }

  return (
    <UserProvider>
      <ProjectProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="flex">
            <Sidebar activeView={activeView} onViewChange={setActiveView} />
            <main className="flex-1 p-6">
              <div className="max-w-6xl mx-auto">
                {renderView()}
              </div>
            </main>
          </div>
        </div>
      </ProjectProvider>
    </UserProvider>
  )
}

export default App