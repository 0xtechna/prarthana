import { motion } from 'framer-motion'
import type { Prayer } from '../data/prayers'

interface PrayerCardProps {
  prayer: Prayer
  index?: number
  favorite?: boolean
  onOpen: () => void
  onToggleFavorite?: () => void
}

export default function PrayerCard({
  prayer,
  index = 0,
  favorite,
  onOpen,
  onToggleFavorite,
}: PrayerCardProps) {
  return (
    <motion.article
      className="card"
      style={{ padding: 16, cursor: 'pointer' }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.35), duration: 0.35 }}
      whileTap={{ scale: 0.985 }}
      onClick={onOpen}
    >
      <div className="row-between" style={{ marginBottom: 8 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>
            {prayer.deity}
          </div>
          <h3 className="h3" style={{ fontSize: '1.2rem' }}>
            {prayer.title}
          </h3>
        </div>
        {onToggleFavorite && (
          <button
            type="button"
            className={`icon-btn${favorite ? ' active' : ''}`}
            aria-label={favorite ? 'Remove favorite' : 'Add favorite'}
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite()
            }}
          >
            {favorite ? '★' : '☆'}
          </button>
        )}
      </div>
      <p className="body" style={{ fontSize: 14, marginBottom: 12 }}>
        {prayer.why}
      </p>
      <div className="row-between">
        <div className="benefit-pills">
          {prayer.benefits.slice(0, 2).map((b) => (
            <span key={b} className="benefit-pill">
              {b}
            </span>
          ))}
        </div>
        <span className="muted">{prayer.minutes} min</span>
      </div>
    </motion.article>
  )
}
