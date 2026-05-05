import { createContext, useContext, useEffect, useState } from 'react'
import type { SkinId } from '../types'
import { DEFAULT_SKIN, skinVars } from '../data/skins'

interface ThemeCtx {
  skinId: SkinId
  setSkin: (id: SkinId) => void
}

const ThemeContext = createContext<ThemeCtx | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [skinId, setSkinId] = useState<SkinId>(() => {
    return (localStorage.getItem('ekg_skin') as SkinId) ?? DEFAULT_SKIN
  })

  useEffect(() => {
    const vars = skinVars[skinId]
    const root = document.documentElement
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v))
    localStorage.setItem('ekg_skin', skinId)
  }, [skinId])

  return (
    <ThemeContext.Provider value={{ skinId, setSkin: setSkinId }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme outside ThemeProvider')
  return ctx
}
