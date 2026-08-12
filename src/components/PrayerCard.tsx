import { motion, useReducedMotion } from 'framer-motion'
import { getDeityMeta, type Prayer } from '../data/prayers'
import DeitySeal from './DeitySeal'

interface PrayerCardProps {
  prayer: Prayer
  index?: number
  favorite?: boolean
  onOpen: () => void
  onToggleFavorite?: () => void
  compact?: boolean
}

export default function PrayerCard({
  prayer,
  index = 0,
  favorite,
  onOpen,
  onToggleFavorite,
  compact,
}: PrayerCardProps) {
  const deity = getDeityMeta(prayer)
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`prayer-card${compact ? ' compact' : ''}`}
      initial={reduceMotion || index > 8 ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.025, 0.18), duration: 0.3 }}
    >
      <button type="button" className="prayer-card-main" onClick={onOpen}>
        <DeitySeal deity={deity} size={compact ? 'sm' : 'md'} />
        <span className="prayer-card-copy">
          <span className="prayer-card-kicker">
            {prayer.teluguTitle ?? deity.telugu}
          </span>
          <span className="prayer-card-title">{prayer.title}</span>
          {!compact && <span className="prayer-card-why">{prayer.why}</span>}
          <span className="prayer-card-meta">
            <span>{prayer.kind ?? (prayer.source ? 'Traditional' : 'Reflection')}</span>
            <span aria-hidden="true">·</span>
            <span>{prayer.minutes} min</span>
            {prayer.teluguLines && (
              <>
                <span aria-hidden="true">·</span>
                <span lang="te">తెలుగు</span>
              </>
            )}
          </span>
        </span>
        <span className="card-chevron" aria-hidden="true">›</span>
      </button>

      {onToggleFavorite && (
        <button
          type="button"
          className={`save-button${favorite ? ' active' : ''}`}
          aria-label={favorite ? `Remove ${prayer.title} from saved prayers` : `Save ${prayer.title}`}
          aria-pressed={favorite}
          onClick={onToggleFavorite}
        >
          <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
        </button>
      )}
    </motion.article>
  )
}
