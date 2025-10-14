'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'

import { getStoredTheme, setStoredTheme, type ThemeMode } from '@/shared/lib/theme'
import { Button } from '@/shared/ui/button'

export function ThemeToggle(): JSX.Element {
  const router = useRouter()
  const pathname = usePathname()
  const [mode, setMode] = useState<ThemeMode>('default')

  useEffect(() => {
    const stored = getStoredTheme()
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMode(stored)
    }
  }, [])

  const toggle = useCallback(() => {
    const next: ThemeMode = mode === 'a11y' ? 'default' : 'a11y'
    setMode(next)
    setStoredTheme(next)
    // навигация между обычной и спец-веткой, сохраняя относительный путь
    const inA11y = pathname?.startsWith('/special') || pathname?.startsWith('/(a11y)')
    if (next === 'a11y') {
      // в спец-ветку
      if (inA11y) return
      router.push('/special')
    } else {
      // в обычную ветку
      if (!inA11y) return
      router.push('/')
    }
  }, [mode, pathname, router])

  return (
    <Button variant="outline" size="sm" onClick={toggle} aria-pressed={mode === 'a11y'}>
      {mode === 'a11y' ? 'Обычная версия' : 'Версия для слабовидящих'}
    </Button>
  )
}
