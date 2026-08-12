import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import DeitySeal from '../components/DeitySeal'
import PrayerCard from '../components/PrayerCard'
import {
  CATEGORIES,
  DEITIES,
  getDeityMeta,
  getFeaturedPrayers,
  searchPrayers,
  type DeityId,
  type PrayerCategory,
} from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'

interface LibraryScreenProps {
  practice: PracticeApi
  onOpenPrayer: (id: string) => void
  selectedDeity: DeityId | 'all'
  onDeityChange: (id: DeityId | 'all') => void
}

export default function LibraryScreen({
  practice,
  onOpenPrayer,
  selectedDeity,
  onDeityChange,
}: LibraryScreenProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<PrayerCategory | 'all'>('all')
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const reduceMotion = useReducedMotion()
  const favoriteIds = practice.state.favorites

  const list = useMemo(() => {
    let items = searchPrayers(query)
    if (selectedDeity !== 'all') {
      items = items.filter((prayer) => getDeityMeta(prayer).id === selectedDeity)
    }
    if (category !== 'all') items = items.filter((prayer) => prayer.category === category)
    if (showFavoritesOnly) items = items.filter((prayer) => favoriteIds.includes(prayer.id))
    return items
  }, [query, category, selectedDeity, showFavoritesOnly, favoriteIds])

  const featured = getFeaturedPrayers().slice(0, 6)
  const selectedMeta = selectedDeity === 'all' ? undefined : DEITIES.find((deity) => deity.id === selectedDeity)
  const hasFilters = query.trim() || category !== 'all' || selectedDeity !== 'all' || showFavoritesOnly

  const clearFilters = () => {
    setQuery('')
    setCategory('all')
    setShowFavoritesOnly(false)
    onDeityChange('all')
  }

  return (
    <div className="page library-page">
      <motion.header
        className="library-header"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="eyebrow">Sacred library · <span lang="te">ప్రార్థనలు</span></span>
        <h1>Find the prayer<br />your heart needs.</h1>
        <p>{list.length} prayers in this view · Telugu script on traditional favorites</p>
      </motion.header>

      <div className="library-sticky-tools">
        <label className="search-wrap">
          <span className="sr-only">Search prayers</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search Ganesha, Durga, peace…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
        </label>
      </div>

      <section className="deity-filter-section" aria-labelledby="deity-heading">
        <div className="section-heading compact-heading">
          <div><span className="eyebrow">Sacred forms</span><h2 id="deity-heading">Choose a deity</h2></div>
        </div>
        <div className="deity-filter-row">
          <button
            type="button"
            className={selectedDeity === 'all' ? 'active' : ''}
            onClick={() => onDeityChange('all')}
            aria-pressed={selectedDeity === 'all'}
          >
            <span className="all-deities-mark" aria-hidden="true">✦</span>
            <strong>All</strong>
            <small>Every form</small>
          </button>
          {DEITIES.filter((deity) => deity.id !== 'universal').map((deity) => (
            <button
              type="button"
              key={deity.id}
              className={selectedDeity === deity.id ? 'active' : ''}
              onClick={() => onDeityChange(deity.id)}
              aria-pressed={selectedDeity === deity.id}
            >
              <DeitySeal deity={deity} size="sm" selected={selectedDeity === deity.id} />
              <strong>{deity.name}</strong>
              <small lang="te">{deity.telugu}</small>
            </button>
          ))}
        </div>
      </section>

      <div className="chip-row" aria-label="Filter by intention">
        {CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chip${category === item.id ? ' active' : ''}`}
            onClick={() => setCategory(item.id)}
            aria-pressed={category === item.id}
          >
            <span aria-hidden="true">{item.emoji}</span> {item.label}
          </button>
        ))}
        <button
          type="button"
          className={`chip${showFavoritesOnly ? ' active' : ''}`}
          onClick={() => setShowFavoritesOnly((value) => !value)}
          aria-pressed={showFavoritesOnly}
        >
          <span aria-hidden="true">♥</span> Saved
        </button>
      </div>

      {!hasFilters && (
        <section className="section-block featured-library">
          <div className="section-heading">
            <div><span className="eyebrow">Loved across homes</span><h2>Popular prayers</h2></div>
          </div>
          <div className="featured-prayer-scroll">
            {featured.map((prayer) => {
              const deity = getDeityMeta(prayer)
              return (
                <button key={prayer.id} type="button" onClick={() => onOpenPrayer(prayer.id)}>
                  <div className="featured-card-glow" style={{ background: deity.soft }} />
                  <DeitySeal deity={deity} />
                  <small>{deity.name} · {prayer.minutes} min</small>
                  <strong>{prayer.title}</strong>
                  <span>{prayer.benefits[0]}</span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      <section className="section-block library-results">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{selectedMeta ? selectedMeta.telugu : 'Explore'}</span>
            <h2>{selectedMeta ? `${selectedMeta.name} prayers` : hasFilters ? 'Your results' : 'All prayers'}</h2>
          </div>
          <span className="result-count">{list.length}</span>
        </div>

        <div className="prayer-list">
          {list.map((prayer, index) => (
            <PrayerCard
              key={prayer.id}
              prayer={prayer}
              index={index}
              favorite={practice.isFavorite(prayer.id)}
              onOpen={() => onOpenPrayer(prayer.id)}
              onToggleFavorite={() => practice.toggleFavorite(prayer.id)}
            />
          ))}
        </div>

        {list.length === 0 && (
          <div className="empty-state">
            <span aria-hidden="true">ఓం</span>
            <h3>No prayers found</h3>
            <p>Try another deity or clear the filters.</p>
            <button type="button" className="btn btn-ghost" onClick={clearFilters}>Clear filters</button>
          </div>
        )}
      </section>

      <aside className="tradition-note">
        <span className="eyebrow">A note on tradition</span>
        <p>Pronunciation and wording can vary by family and lineage. Sources are shown with each prayer; Telugu texts should be read in the tradition familiar to your home.</p>
      </aside>
    </div>
  )
}
