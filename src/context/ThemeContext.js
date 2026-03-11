'use client'
import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const THEMES = {
  dark: {
    bg: '#080808', bgSecondary: '#0E0E0E', bgTertiary: '#111',
    border: '#1A1A1A', borderHover: '#2A2A2A',
    text: '#F0EDE8', textSecondary: '#888', textMuted: '#444',
    surface: '#0C0C0C', surfaceHover: '#141414',
    inputBg: '#0C0C0C', inputBorder: '#1E1E1E',
    shadow: '0 8px 32px rgba(0,0,0,0.6)',
    shadowSm: '0 2px 8px rgba(0,0,0,0.4)',
    scrollbar: '#1E1E1E',
    mode: 'dark',
  },
  light: {
    bg: '#F8F6F2', bgSecondary: '#FFFFFF', bgTertiary: '#F2EFE9',
    border: '#E8E3DC', borderHover: '#D4CFC7',
    text: '#1A1612', textSecondary: '#6B6560', textMuted: '#B0A89E',
    surface: '#FFFFFF', surfaceHover: '#F5F2EE',
    inputBg: '#FFFFFF', inputBorder: '#E0DDD7',
    shadow: '0 8px 32px rgba(0,0,0,0.08)',
    shadowSm: '0 2px 8px rgba(0,0,0,0.05)',
    scrollbar: '#D4CFC7',
    mode: 'light',
  },
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('system')
  const [resolved, setResolved] = useState('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('avorria-theme')
    if (saved) setMode(saved)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const resolve = () => {
      if (mode === 'system') setResolved(mq.matches ? 'dark' : 'light')
      else setResolved(mode)
    }
    resolve()
    if (mode === 'system') mq.addEventListener('change', resolve)
    localStorage.setItem('avorria-theme', mode)
    return () => mq.removeEventListener('change', resolve)
  }, [mode, mounted])

  const theme = THEMES[resolved] || THEMES.dark

  return (
    <ThemeContext.Provider value={{ mode, setMode, theme, resolved }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
