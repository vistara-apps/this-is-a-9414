import React from 'react'
import { Sparkles, User } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const Header = () => {
  const { user } = useUser()

  return (
    <header className="bg-surface border-b border-gray-200 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-8 h-8 text-accent" />
          <h1 className="text-2xl font-bold text-text-primary">ScriptSpark</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-sm text-text-secondary capitalize">
            {user.subscriptionTier} Plan
          </span>
          <div className="flex items-center space-x-2 bg-gray-100 rounded-full px-3 py-2">
            <User className="w-4 h-4 text-text-secondary" />
            <span className="text-sm text-text-primary">{user.email}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header