import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'prarthana-practice-v1'

export interface PracticeState {
  /** ISO date strings YYYY-MM-DD when morning sequence completed */
  completedDays: string[]
  favorites: string[]
  lastCompletedAt: string | null
  /** Total individual prayer recitations */
  totalRecitations: number
}

function todayKey(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function load(): PracticeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { completedDays: [], favorites: [], lastCompletedAt: null, totalRecitations: 0 }
    }
    const parsed = JSON.parse(raw) as PracticeState
    return {
      completedDays: parsed.completedDays ?? [],
      favorites: parsed.favorites ?? [],
      lastCompletedAt: parsed.lastCompletedAt ?? null,
      totalRecitations: parsed.totalRecitations ?? 0,
    }
  } catch {
    return { completedDays: [], favorites: [], lastCompletedAt: null, totalRecitations: 0 }
  }
}

function computeStreak(days: string[]): number {
  if (days.length === 0) return 0
  const set = new Set(days)
  let streak = 0
  const cursor = new Date()
  // If not done today, start from yesterday
  const key = todayKey()
  if (!set.has(key)) {
    cursor.setDate(cursor.getDate() - 1)
  }
  while (true) {
    const k = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`
    if (!set.has(k)) break
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function usePractice() {
  const [state, setState] = useState<PracticeState>(() => load())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const isTodayComplete = state.completedDays.includes(todayKey())
  const streak = computeStreak(state.completedDays)

  const completeMorning = useCallback(() => {
    const key = todayKey()
    setState((prev) => {
      if (prev.completedDays.includes(key)) {
        return {
          ...prev,
          lastCompletedAt: new Date().toISOString(),
        }
      }
      return {
        ...prev,
        completedDays: [...prev.completedDays, key],
        lastCompletedAt: new Date().toISOString(),
      }
    })
  }, [])

  const recordRecitation = useCallback(() => {
    setState((prev) => ({
      ...prev,
      totalRecitations: prev.totalRecitations + 1,
    }))
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setState((prev) => {
      const has = prev.favorites.includes(id)
      return {
        ...prev,
        favorites: has ? prev.favorites.filter((f) => f !== id) : [...prev.favorites, id],
      }
    })
  }, [])

  const isFavorite = useCallback(
    (id: string) => state.favorites.includes(id),
    [state.favorites],
  )

  return {
    state,
    streak,
    isTodayComplete,
    completeMorning,
    recordRecitation,
    toggleFavorite,
    isFavorite,
    todayKey: todayKey(),
  }
}

export type PracticeApi = ReturnType<typeof usePractice>
