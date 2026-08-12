import { useCallback, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'prarthana-practice-v2'
const LEGACY_STORAGE_KEY = 'prarthana-practice-v1'

export type ScriptPreference = 'telugu' | 'roman'
export type ReadingMode = 'guided' | 'full'

export interface ReadingPreferences {
  script: ScriptPreference
  mode: ReadingMode
  fontScale: number
}

export interface MorningProgress {
  step: number
  updatedAt: string
}

export interface PracticeState {
  version: 2
  completedDays: string[]
  favorites: string[]
  recentPrayerIds: string[]
  lastCompletedAt: string | null
  totalRecitations: number
  morningProgress: MorningProgress | null
  preferences: ReadingPreferences
}

const DEFAULT_STATE: PracticeState = {
  version: 2,
  completedDays: [],
  favorites: [],
  recentPrayerIds: [],
  lastCompletedAt: null,
  totalRecitations: 0,
  morningProgress: null,
  preferences: {
    script: 'telugu',
    mode: 'full',
    fontScale: 1,
  },
}

export function localDateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter((item): item is string => typeof item === 'string'))]
}

function load(): PracticeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw) as Partial<PracticeState>
    const preferences = parsed.preferences ?? DEFAULT_STATE.preferences
    return {
      version: 2,
      completedDays: sanitizeStringArray(parsed.completedDays),
      favorites: sanitizeStringArray(parsed.favorites),
      recentPrayerIds: sanitizeStringArray(parsed.recentPrayerIds).slice(0, 8),
      lastCompletedAt: typeof parsed.lastCompletedAt === 'string' ? parsed.lastCompletedAt : null,
      totalRecitations:
        typeof parsed.totalRecitations === 'number' && parsed.totalRecitations >= 0
          ? Math.floor(parsed.totalRecitations)
          : 0,
      morningProgress:
        parsed.morningProgress && typeof parsed.morningProgress.step === 'number'
          ? {
              step: Math.max(0, Math.floor(parsed.morningProgress.step)),
              updatedAt:
                typeof parsed.morningProgress.updatedAt === 'string'
                  ? parsed.morningProgress.updatedAt
                  : new Date().toISOString(),
            }
          : null,
      preferences: {
        script: preferences.script === 'roman' ? 'roman' : 'telugu',
        // Continuous reading is the default mobile experience. Keep the
        // field for backwards compatibility with older saved state.
        mode: 'full',
        fontScale:
          typeof preferences.fontScale === 'number'
            ? Math.min(1.35, Math.max(0.9, preferences.fontScale))
            : 1,
      },
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function computeStreak(days: string[], now = new Date()): number {
  if (days.length === 0) return 0
  const set = new Set(days)
  let streak = 0
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)
  if (!set.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (set.has(localDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function usePractice() {
  const [state, setState] = useState<PracticeState>(() => load())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Private browsing or a full device can make storage unavailable.
    }
  }, [state])

  const todayKey = localDateKey()
  const isTodayComplete = state.completedDays.includes(todayKey)
  const streak = useMemo(() => computeStreak(state.completedDays), [state.completedDays])

  const completeMorning = useCallback(() => {
    const key = localDateKey()
    setState((previous) => ({
      ...previous,
      completedDays: previous.completedDays.includes(key)
        ? previous.completedDays
        : [...previous.completedDays, key],
      lastCompletedAt: new Date().toISOString(),
      morningProgress: null,
    }))
  }, [])

  const recordRecitation = useCallback((id?: string) => {
    setState((previous) => ({
      ...previous,
      totalRecitations: previous.totalRecitations + 1,
      recentPrayerIds: id
        ? [id, ...previous.recentPrayerIds.filter((prayerId) => prayerId !== id)].slice(0, 8)
        : previous.recentPrayerIds,
    }))
  }, [])

  const recordOpenedPrayer = useCallback((id: string) => {
    setState((previous) => ({
      ...previous,
      recentPrayerIds: [id, ...previous.recentPrayerIds.filter((prayerId) => prayerId !== id)].slice(
        0,
        8,
      ),
    }))
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setState((previous) => {
      const has = previous.favorites.includes(id)
      return {
        ...previous,
        favorites: has
          ? previous.favorites.filter((favorite) => favorite !== id)
          : [id, ...previous.favorites],
      }
    })
  }, [])

  const isFavorite = useCallback(
    (id: string) => state.favorites.includes(id),
    [state.favorites],
  )

  const setMorningProgress = useCallback((step: number) => {
    setState((previous) => ({
      ...previous,
      morningProgress: { step: Math.max(0, Math.floor(step)), updatedAt: new Date().toISOString() },
    }))
  }, [])

  const clearMorningProgress = useCallback(() => {
    setState((previous) => ({ ...previous, morningProgress: null }))
  }, [])

  const updatePreferences = useCallback((patch: Partial<ReadingPreferences>) => {
    setState((previous) => ({
      ...previous,
      preferences: {
        ...previous.preferences,
        ...patch,
        fontScale:
          patch.fontScale == null
            ? previous.preferences.fontScale
            : Math.min(1.35, Math.max(0.9, patch.fontScale)),
      },
    }))
  }, [])

  return {
    state,
    streak,
    isTodayComplete,
    completeMorning,
    recordRecitation,
    recordOpenedPrayer,
    toggleFavorite,
    isFavorite,
    setMorningProgress,
    clearMorningProgress,
    updatePreferences,
    todayKey,
  }
}

export type PracticeApi = ReturnType<typeof usePractice>
