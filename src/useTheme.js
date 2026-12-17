import { useSyncExternalStore } from 'react'

const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function isDark() {
  return document.documentElement.classList.contains('dark')
}

export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark)

  const toggle = () => {
    const next = !isDark()
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    listeners.forEach((listener) => listener())
  }

  return { dark, toggle }
}
