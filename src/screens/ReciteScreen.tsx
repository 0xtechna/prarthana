import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { getDeityMeta, type Prayer } from '../data/prayers'
import type { PracticeApi, ReadingMode, ScriptPreference } from '../hooks/usePractice'
import DeitySeal from '../components/DeitySeal'

interface ReciteScreenProps {
  prayer: Prayer
  practice: PracticeApi
  onBack: () => void
  embedded?: boolean
  onComplete?: () => void
  completeLabel?: string
}

function vibrate() {
  if ('vibrate' in navigator) navigator.vibrate(7)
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
  const [fullScrollProgress, setFullScrollProgress] = useState(0)
  const recordedRef = useRef(false)
  const pageRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const deity = getDeityMeta(prayer)
  const preferences = practice.state.preferences
  const hasTelugu = Boolean(prayer.teluguLines?.length)
  const activeScript: ScriptPreference = preferences.script === 'telugu' && hasTelugu ? 'telugu' : 'roman'
  const lines = useMemo(
    () => (activeScript === 'telugu' ? prayer.teluguLines ?? prayer.lines : prayer.lines),
    [activeScript, prayer.lines, prayer.teluguLines],
  )

  useEffect(() => {
    setLineIndex(0)
    setShowMeaning(false)
    setFinished(false)
    setFullScrollProgress(0)
    recordedRef.current = false
  }, [prayer.id])

  useEffect(() => {
    if (preferences.mode !== 'full') return
    const frame = window.requestAnimationFrame(() => {
      const element = pageRef.current
      if (!element) return
      const scrollable = element.scrollHeight - element.clientHeight
      setFullScrollProgress(scrollable <= 2 ? 1 : Math.min(1, element.scrollTop / scrollable))
    })
    return () => window.cancelAnimationFrame(frame)
  }, [preferences.mode, activeScript, prayer.id])

  const total = lines.length
  const progress = finished ? 1 : preferences.mode === 'full' ? fullScrollProgress : (lineIndex + 1) / total

  const finish = () => {
    if (!recordedRef.current) {
      recordedRef.current = true
      practice.recordRecitation(prayer.id)
    }
    setFinished(true)
    vibrate()
  }

  const next = () => {
    if (lineIndex < total - 1) {
      setLineIndex((index) => index + 1)
      vibrate()
      return
    }
    finish()
  }

  const previous = () => {
    if (finished) {
      setFinished(false)
      return
    }
    setLineIndex((index) => Math.max(0, index - 1))
    vibrate()
  }

  const setMode = (mode: ReadingMode) => {
    practice.updatePreferences({ mode })
    setFinished(false)
  }

  const setScript = (script: ScriptPreference) => {
    practice.updatePreferences({ script })
    setLineIndex(0)
  }

  return (
    <div
      ref={pageRef}
      className="page recite-page page-full"
      onScroll={(event) => {
        if (preferences.mode !== 'full') return
        const element = event.currentTarget
        const scrollable = element.scrollHeight - element.clientHeight
        setFullScrollProgress(scrollable <= 2 ? 1 : Math.min(1, element.scrollTop / scrollable))
      }}
    >
      <header className="recite-header">
        <button type="button" className="icon-btn" onClick={onBack} aria-label={embedded ? 'Exit practice' : 'Back to prayers'}>
          <span aria-hidden="true">‹</span>
        </button>
        <div className="recite-heading">
          <span className="eyebrow">{prayer.deity}</span>
          <strong>{prayer.title}</strong>
        </div>
        <button
          type="button"
          className={`icon-btn${practice.isFavorite(prayer.id) ? ' active' : ''}`}
          onClick={() => practice.toggleFavorite(prayer.id)}
          aria-label={practice.isFavorite(prayer.id) ? 'Remove from saved prayers' : 'Save prayer'}
          aria-pressed={practice.isFavorite(prayer.id)}
        >
          <span aria-hidden="true">{practice.isFavorite(prayer.id) ? '♥' : '♡'}</span>
        </button>
      </header>

      <div
        className="recite-progress"
        role="progressbar"
        aria-label="Prayer progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <motion.span
          initial={false}
          animate={{ width: `${progress * 100}%` }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.3 }}
        />
      </div>

      <div className="recite-toolbar" aria-label="Reading controls">
        {hasTelugu && (
          <div className="segmented-control compact" aria-label="Prayer script">
            {([
              ['telugu', 'తెలుగు'],
              ['roman', 'Roman'],
            ] as const).map(([value, label]) => (
              <button
                type="button"
                key={value}
                className={activeScript === value ? 'active' : ''}
                onClick={() => setScript(value)}
                aria-pressed={activeScript === value}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="font-controls" aria-label="Prayer text size">
          <button
            type="button"
            onClick={() => practice.updatePreferences({ fontScale: preferences.fontScale - 0.1 })}
            aria-label="Make prayer text smaller"
            disabled={preferences.fontScale <= 0.9}
          >
            A−
          </button>
          <button
            type="button"
            onClick={() => practice.updatePreferences({ fontScale: preferences.fontScale + 0.1 })}
            aria-label="Make prayer text larger"
            disabled={preferences.fontScale >= 1.35}
          >
            A+
          </button>
        </div>
      </div>

      <div className="segmented-control recite-mode" aria-label="Reading mode">
        <button
          type="button"
          className={preferences.mode === 'guided' ? 'active' : ''}
          aria-pressed={preferences.mode === 'guided'}
          onClick={() => setMode('guided')}
        >
          One verse
        </button>
        <button
          type="button"
          className={preferences.mode === 'full' ? 'active' : ''}
          aria-pressed={preferences.mode === 'full'}
          onClick={() => setMode('full')}
        >
          Full prayer
        </button>
      </div>

      <main className="recite-content" style={{ '--prayer-scale': preferences.fontScale } as CSSProperties}>
        <AnimatePresence mode="wait" initial={false}>
          {finished ? (
            <motion.section
              key="complete"
              className="recite-complete"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="completion-mandala"><DeitySeal deity={deity} size="lg" /></div>
              <span className="eyebrow">Prayer complete</span>
              <h2>{activeScript === 'telugu' && prayer.teluguTitle ? prayer.teluguTitle : 'Om Shanti'}</h2>
              <p>{prayer.why}</p>
            </motion.section>
          ) : preferences.mode === 'guided' ? (
            <motion.section
              key={`${prayer.id}-${activeScript}-${lineIndex}`}
              className="guided-verse"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              lang={activeScript === 'telugu' ? 'te' : 'sa-Latn'}
            >
              <span className="verse-number">{String(lineIndex + 1).padStart(2, '0')}</span>
              <p aria-live="polite">{lines[lineIndex]}</p>
              <span className="verse-count">Verse {lineIndex + 1} of {total}</span>
            </motion.section>
          ) : (
            <motion.ol
              key={`full-${prayer.id}-${activeScript}`}
              className="full-prayer"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              lang={activeScript === 'telugu' ? 'te' : 'sa-Latn'}
            >
              {lines.map((line, index) => (
                <li key={`${prayer.id}-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{line}</p>
                </li>
              ))}
            </motion.ol>
          )}
        </AnimatePresence>
      </main>

      <section className="meaning-disclosure">
        <button
          type="button"
          className="meaning-trigger"
          onClick={() => setShowMeaning((visible) => !visible)}
          aria-expanded={showMeaning}
        >
          <span><small>UNDERSTAND</small>Meaning & tradition</span>
          <span aria-hidden="true">{showMeaning ? '−' : '+'}</span>
        </button>
        <AnimatePresence initial={false}>
          {showMeaning && (
            <motion.div
              className="meaning-panel"
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            >
              <p>{prayer.meaning}</p>
              {prayer.source && <small>Source: {prayer.source}</small>}
              <div className="benefit-pills">
                {prayer.benefits.map((benefit) => <span key={benefit}>{benefit}</span>)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="recite-actions">
        {!finished && preferences.mode === 'guided' && (
          <>
            <button type="button" className="btn btn-ghost" onClick={previous} disabled={lineIndex === 0}>
              Previous
            </button>
            <button type="button" className="btn btn-primary" onClick={next}>
              {lineIndex < total - 1 ? 'Next verse' : 'Complete'}
            </button>
          </>
        )}
        {!finished && preferences.mode === 'full' && (
          <button type="button" className="btn btn-primary btn-block" onClick={finish}>Complete prayer</button>
        )}
        {finished && (
          <>
            <button type="button" className="btn btn-ghost" onClick={previous}>Read again</button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => (onComplete ? onComplete() : onBack())}
            >
              {completeLabel}
            </button>
          </>
        )}
      </footer>
    </div>
  )
}
