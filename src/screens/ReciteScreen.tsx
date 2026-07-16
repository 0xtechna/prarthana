import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Prayer } from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'

interface ReciteScreenProps {
  prayer: Prayer
  practice: PracticeApi
  onBack: () => void
  /** When true, hide library-style chrome for sequence embedding */
  embedded?: boolean
  onComplete?: () => void
  completeLabel?: string
}

export default function ReciteScreen({
  prayer,
  practice,
  onBack,
  embedded,
  onComplete,
  completeLabel = 'Done',
}: ReciteScreenProps) {
  const [lineIndex, setLineIndex] = useState(0)
  const [showMeaning, setShowMeaning] = useState(false)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    setLineIndex(0)
    setShowMeaning(false)
    setFinished(false)
  }, [prayer.id])

  const total = prayer.lines.length
  const progress = finished ? 1 : (lineIndex + 1) / total

  const next = () => {
    if (lineIndex < total - 1) {
      setLineIndex((i) => i + 1)
      return
    }
    if (!finished) {
      setFinished(true)
      practice.recordRecitation()
    }
  }

  const prev = () => {
    if (finished) {
      setFinished(false)
      return
    }
    setLineIndex((i) => Math.max(0, i - 1))
  }

  return (
    <div className="page page-full stack-lg" style={{ minHeight: '100%' }}>
      <div className="row-between">
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Back">
          ←
        </button>
        <div style={{ textAlign: 'center', flex: 1, padding: '0 8px' }}>
          <div className="eyebrow">{prayer.deity}</div>
          <div style={{ fontWeight: 600, fontSize: 15 }}>{prayer.title}</div>
        </div>
        <button
          type="button"
          className={`icon-btn${practice.isFavorite(prayer.id) ? ' active' : ''}`}
          onClick={() => practice.toggleFavorite(prayer.id)}
          aria-label="Favorite"
        >
          {practice.isFavorite(prayer.id) ? '★' : '☆'}
        </button>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 4,
          borderRadius: 4,
          background: 'rgba(255,248,240,0.08)',
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #FFD700, #E8A820)',
            borderRadius: 4,
          }}
          initial={false}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={`lines-${prayer.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              className="prayer-lines"
            >
              {prayer.lines.map((line, i) => {
                const dist = Math.abs(i - lineIndex)
                const isActive = i === lineIndex
                return (
                  <motion.p
                    key={`${prayer.id}-${i}`}
                    className={`prayer-line${isActive ? ' active' : dist > 1 ? ' dim' : ''}`}
                    animate={{
                      opacity: isActive ? 1 : dist === 1 ? 0.45 : 0.2,
                      scale: isActive ? 1.04 : 0.98,
                      y: isActive ? 0 : dist * 2,
                    }}
                    transition={{ duration: 0.35 }}
                  >
                    {line}
                  </motion.p>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="stack"
              style={{ textAlign: 'center', padding: '12px 4px' }}
            >
              <motion.div
                className="lotus-mark"
                animate={{ scale: [1, 1.12, 1], rotate: [0, 4, -4, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                🪷
              </motion.div>
              <h2 className="h2">Beautifully done</h2>
              <p className="body">{prayer.why}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showMeaning && (
          <motion.div
            className="card"
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: 10 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="eyebrow" style={{ marginBottom: 8 }}>
              Meaning
            </div>
            <p className="body-lg" style={{ fontSize: 16 }}>
              {prayer.meaning}
            </p>
            {prayer.source && (
              <p className="muted" style={{ marginTop: 10 }}>
                Source: {prayer.source}
              </p>
            )}
            <div className="benefit-pills" style={{ marginTop: 12 }}>
              {prayer.benefits.map((b) => (
                <span key={b} className="benefit-pill">
                  {b}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="stack">
        <button
          type="button"
          className="btn btn-ghost btn-block"
          onClick={() => setShowMeaning((v) => !v)}
        >
          {showMeaning ? 'Hide meaning' : 'Show meaning'}
        </button>

        {!finished ? (
          <div className="row" style={{ gap: 10 }}>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ flex: 1 }}
              onClick={prev}
              disabled={lineIndex === 0}
            >
              Previous
            </button>
            <button type="button" className="btn btn-primary" style={{ flex: 1.4 }} onClick={next}>
              {lineIndex < total - 1 ? 'Next line' : 'Finish'}
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => {
              if (onComplete) onComplete()
              else onBack()
            }}
          >
            {completeLabel}
          </button>
        )}

        {!embedded && (
          <p className="muted" style={{ textAlign: 'center' }}>
            Line {Math.min(lineIndex + 1, total)} of {total}
          </p>
        )}
      </div>
    </div>
  )
}
