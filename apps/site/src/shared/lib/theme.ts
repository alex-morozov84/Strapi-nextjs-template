export type ThemeMode = 'default' | 'a11y'

const STORAGE_KEY = 'udmteatr.theme'

export function getStoredTheme(): ThemeMode | null {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null
    if (!raw) return null
    return (raw === 'a11y' ? 'a11y' : 'default') as ThemeMode
  } catch {
    return null
  }
}

export function setStoredTheme(mode: ThemeMode): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, mode)
      // Записываем также cookie, чтобы SSR мог применить тему до гидратации
      const maxAge = 60 * 60 * 24 * 365 // 1 год
      document.cookie = `udmteatr.theme=${mode}; Max-Age=${maxAge}; Path=/; SameSite=Lax`
    }
  } catch {
    // ignore
  }
}
