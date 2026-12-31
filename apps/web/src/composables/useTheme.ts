import { computed, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const THEME_STORAGE_KEY = 'pulsera_theme'

function readInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'dark' || attr === 'light') return attr
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark') return 'dark'
  } catch {
    // Ignore storage access issues.
  }
  return 'light'
}

const currentTheme = ref<ThemeMode>(readInitialTheme())

function applyTheme(mode: ThemeMode) {
  currentTheme.value = mode
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', mode)
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // Ignore storage write errors.
  }
}

export function useTheme() {
  const isDark = computed(() => currentTheme.value === 'dark')
  const toggleLabel = computed(() => (isDark.value ? 'Kunduzgi rejim' : 'Tungi rejim'))

  function toggleTheme() {
    applyTheme(isDark.value ? 'light' : 'dark')
  }

  return {
    theme: currentTheme,
    isDark,
    toggleLabel,
    toggleTheme,
  }
}
