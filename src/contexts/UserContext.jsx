import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'user@example.com',
    subscriptionTier: 'pro',
    brandSettings: {
      logoUrl: '',
      colors: {
        primary: '#0066cc',
        secondary: '#00b894'
      },
      fonts: {
        heading: 'Inter',
        body: 'Inter'
      }
    }
  })

  const updateBrandSettings = (newSettings) => {
    setUser(prev => ({
      ...prev,
      brandSettings: { ...prev.brandSettings, ...newSettings }
    }))
  }

  return (
    <UserContext.Provider value={{ user, setUser, updateBrandSettings }}>
      {children}
    </UserContext.Provider>
  )
}