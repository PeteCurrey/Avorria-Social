'use client'
import { useState, useEffect } from 'react'
import { ThemeProvider, useTheme } from '@/context/ThemeContext'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { AppProvider, useApp } from '@/context/AppContext'
import '@/styles/globals.css'

import LoginPage          from '@/components/auth/LoginPage'
import Sidebar            from '@/components/layout/Sidebar'
import DashboardView      from '@/components/clients/DashboardView'
import ClientsView        from '@/components/clients/ClientsView'
import ContentStudioView  from '@/components/content/ContentStudioView'
import CalendarView       from '@/components/calendar/CalendarView'
import AnalyticsView      from '@/components/analytics/AnalyticsView'
import TeamView           from '@/components/settings/TeamView'
import SettingsView       from '@/components/settings/SettingsView'
import ClientPortalView   from '@/components/clients/ClientPortalView'

function InnerShell() {
  const { user } = useAuth()
  const { theme } = useTheme()
  const { branding } = useApp()
  const [view, setView] = useState('dashboard')

  // Set initial view based on role
  useEffect(() => {
    if (user?.role === 'client') setView('portal')
    else if (user) setView('dashboard')
  }, [user?.role])

  // Sync accent CSS variable from branding
  useEffect(() => {
    const hex = branding?.accentColor || '#C8A97E'
    document.documentElement.style.setProperty('--accent', hex)
    const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16)
    document.documentElement.style.setProperty('--accent-dark', `rgb(${Math.round(r*.8)},${Math.round(g*.8)},${Math.round(b*.8)})`)
  }, [branding?.accentColor])

  // Sync scrollbar colour with theme
  useEffect(() => {
    const style = document.getElementById('avorria-theme-style') || (() => {
      const s = document.createElement('style')
      s.id = 'avorria-theme-style'
      document.head.appendChild(s)
      return s
    })()
    style.textContent = `
      body { background: ${theme.bg}; color: ${theme.text}; }
      ::-webkit-scrollbar-thumb { background: ${theme.scrollbar}; }
      input, select, textarea { color-scheme: ${theme.mode}; }
    `
  }, [theme])

  if (!user) return <LoginPage />

  const isClient = user.role === 'client'

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, display: 'flex', color: theme.text }}>
      <Sidebar view={view} setView={setView} />
      <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', maxHeight: '100vh' }}>
        {isClient ? (
          <ClientPortalView view={view} />
        ) : (
          <>
            {view === 'dashboard' && <DashboardView setView={setView} />}
            {view === 'clients'   && <ClientsView />}
            {view === 'studio'    && <ContentStudioView />}
            {view === 'calendar'  && <CalendarView />}
            {view === 'analytics' && <AnalyticsView />}
            {view === 'team'      && <TeamView />}
            {view === 'settings'  && <SettingsView />}
          </>
        )}
      </main>
    </div>
  )
}

export default function AppShell() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <InnerShell />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
