import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import PrayerCard from '../components/PrayerCard'
import { CATEGORIES, type PrayerCategory, searchPrayers } from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'

interface LibraryScreenProps {
  practice: PracticeApi
  onOpenPrayer: (id: string) => void
}

export default function LibraryScreen({ practice, onOpenPrayer }: LibraryScreenProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<PrayerCategory | 'all'>('all')
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  const list = useMemo(() => {
    let items = searchPrayers(query)
    if (category !== 'all') items = items.filter((p) => p.category === category)
    if (showFavoritesOnly) items = items.filter((p) => practice.isFavorite(p.id))
    return items
  }, [query, category, showFavoritesOnly, practice])

  return (
    <div className="page stack-lg">
      <motion.header initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          Sacred library
        </div>
        <h1 className="h1" style={{ fontSize: '2.1rem' }}>
          Prayers for every mood
        </h1>
        <p className="body" style={{ marginTop: 8 }}>
          Strong traditional mantras with clear English meanings — built for daily life.
        </p>
      </motion.header>

      <div className="stack">
        <input
          className="search"
          type="search"
          placeholder="Search deity, title, or meaning…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search prayers"
        />

        <div className="chip-row">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`chip${category === c.id ? ' active' : ''}`}
              onClick={() => setCategory(c.id)}
            >
              {c.emoji} {c.label}
            </button>
          ))}
          <button
            type="button"
            className={`chip${showFavoritesOnly ? ' active' : ''}`}
            onClick={() => setShowFavoritesOnly((v) => !v)}
          >
            ★ Favorites
          </button>
        </div>
      </div>

      <div className="muted" style={{ marginTop: -4 }}>
        {list.length} prayer{list.length === 1 ? '' : 's'}
      </div>

      <div className="stack">
        {list.map((p, i) => (
          <PrayerCard
            key={p.id}
            prayer={p}
            index={i}
            favorite={practice.isFavorite(p.id)}
            onOpen={() => onOpenPrayer(p.id)}
            onToggleFavorite={() => practice.toggleFavorite(p.id)}
          />
        ))}
        {list.length === 0 && (
          <div className="card-soft" style={{ textAlign: 'center', padding: 28 }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🔍</div>
            <p className="body">No prayers match. Try another word or category.</p>
          </div>
        )}
      </div>
    </div>
  )
}
