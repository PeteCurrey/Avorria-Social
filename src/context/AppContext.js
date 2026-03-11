'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { CLIENTS, INITIAL_POSTS, DEFAULT_BRANDING, USERS } from '@/data/store'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [clients, setClients]   = useState(CLIENTS)
  const [posts, setPosts]       = useState(INITIAL_POSTS)
  const [users, setUsers]       = useState(USERS)
  const [branding, setBranding] = useState(DEFAULT_BRANDING)
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'review',    text: 'Stride Athletics post needs review',          time: '2m ago',  read: false },
    { id: 2, type: 'approved',  text: 'Verdant Coffee content approved by Marcus',   time: '1h ago',  read: false },
    { id: 3, type: 'scheduled', text: '8 posts scheduled for this week',             time: '3h ago',  read: true  },
  ])

  useEffect(() => {
    const saved = localStorage.getItem('avorria-branding')
    if (saved) {
      try { setBranding(JSON.parse(saved)) } catch {}
    }
  }, [])

  const updateBranding = (updates) => {
    const next = { ...branding, ...updates }
    setBranding(next)
    localStorage.setItem('avorria-branding', JSON.stringify(next))
    // update CSS variable immediately
    if (updates.accentColor) {
      document.documentElement.style.setProperty('--accent', updates.accentColor)
      const hex = updates.accentColor
      const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16)
      document.documentElement.style.setProperty('--accent-dark', `rgb(${Math.round(r*.8)},${Math.round(g*.8)},${Math.round(b*.8)})`)
    }
  }

  const addPost    = (post)         => setPosts(prev => [...prev, { ...post, id: 'p' + Date.now() }])
  const updatePost = (id, updates)  => setPosts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p))
  const deletePost = (id)           => setPosts(prev => prev.filter(p => p.id !== id))
  const addClient  = (client)       => setClients(prev => [...prev, { ...client, id: 'c' + Date.now() }])
  const updateClient = (id, upd)    => setClients(prev => prev.map(c => c.id === id ? { ...c, ...upd } : c))
  const markNotificationRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <AppContext.Provider value={{
      clients, addClient, updateClient,
      posts, addPost, updatePost, deletePost,
      branding, updateBranding,
      users, setUsers,
      notifications, markNotificationRead, unreadCount,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
