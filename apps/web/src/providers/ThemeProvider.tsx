import { useEffect, useMemo, useState, type ReactNode } from 'react'

import type { ThemeMode } from '@/types'

import { getSystemTheme, ThemeContext } from './theme-context'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('system')

  useEffect(() => {
    const resolvedTheme = theme === 'system' ? getSystemTheme() : theme
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
  }, [theme])

  const value = useMemo(() => ({ theme, setTheme }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
