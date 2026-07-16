import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getMorningSequence } from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'
import ReciteScreen from './ReciteScreen'

interface MorningFlowProps {
  practice: PracticeApi
  onClose: () => void
  onFinished: () => void
}

type Phase = 'intro' | 'recite' | 'complete'

export default function MorningFlow({ practice, onClose, onFinished }: MorningFlowProps) {
  const sequence = getMorningSequence()
  const [phase, setPhase] = useState<Phase>('intro')
  const [step, setStep] = useState(0)

  const prayer = sequence[step]

  const handlePrayerComplete = () => {
    if (step < sequence.length - 1) {
      setStep((s) => s + 1)
      return
    }
    practice.completeMorning()
    setPhase('complete')
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 30,
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* soft ambient orbs */}
      <div className="ambient" aria-hidden>
        <motion.div
          className="orb orb-1"
          animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity }}
        />
        <motion.div
          className="orb orb-2"
          animate={{ opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
      </div>

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div
            key="intro"
            className="page page-full stack-lg"
            style={{ zIndex: 1 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            <div className="row-between">
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
                ✕
              </button>
              <span className="badge">After shower</span>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
              <motion.div
                className="lotus-mark"
                style={{ fontSize: 48, textAlign: 'center' }}
                animate={{ y: [0, -8, 0], filter: ['drop-shadow(0 0 12px rgba(232,168,32,0.3))', 'drop-shadow(0 0 24px rgba(255,215,0,0.55))', 'drop-shadow(0 0 12px rgba(232,168,32,0.3))'] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                🪔
              </motion.div>
              <div style={{ textAlign: 'center' }}>
                <div className="eyebrow" style={{ marginBottom: 10 }}>
                  Morning sequence
                </div>
                <h1 className="h1" style={{ fontSize: '2.2rem' }}>
                  Begin with a clean body
                  <br />
                  <span style={{ color: 'var(--gold-bright)' }}>& a quiet mind</span>
                </h1>
                <p className="body" style={{ marginTop: 14, maxWidth: 320, marginInline: 'auto' }}>
                  {sequence.length} prayers · about {sequence.reduce((s, p) => s + p.minutes, 0)}{' '}
                  minutes. Take your time. There is no rush.
                </p>
              </div>

              <div className="stack" style={{ marginTop: 8 }}>
                {sequence.map((p, i) => (
                  <div key={p.id} className="row" style={{ gap: 12, opacity: 0.9 }}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 9,
                        display: 'grid',
                        placeItems: 'center',
                        background: 'var(--gold-soft)',
                        color: 'var(--gold-bright)',
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontSize: 15 }}>{p.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => setPhase('recite')}
            >
              I am ready
            </button>
          </motion.div>
        )}

        {phase === 'recite' && prayer && (
          <motion.div
            key={`recite-${prayer.id}`}
            style={{ flex: 1, zIndex: 1, display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <div style={{ padding: 'calc(12px + var(--safe-top)) 20px 0' }}>
              <div className="step-dots" style={{ marginBottom: 4 }}>
                {sequence.map((p, i) => (
                  <span
                    key={p.id}
                    className={`step-dot${i < step ? ' done' : ''}${i === step ? ' current' : ''}`}
                  />
                ))}
              </div>
              <p className="muted" style={{ textAlign: 'center', marginBottom: 4 }}>
                Prayer {step + 1} of {sequence.length}
              </p>
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ReciteScreen
                prayer={prayer}
                practice={practice}
                embedded
                onBack={onClose}
                onComplete={handlePrayerComplete}
                completeLabel={
                  step < sequence.length - 1 ? 'Next prayer →' : 'Complete morning practice'
                }
              />
            </div>
          </motion.div>
        )}

        {phase === 'complete' && (
          <motion.div
            key="complete"
            className="page page-full stack-lg"
            style={{ zIndex: 1, textAlign: 'center', justifyContent: 'center' }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>
              <motion.div
                style={{ fontSize: 64 }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 14 }}
              >
                ✨
              </motion.div>
              <div className="eyebrow">Morning complete</div>
              <h1 className="h1" style={{ fontSize: '2.4rem' }}>
                Om Shanti
              </h1>
              <p className="body-lg" style={{ maxWidth: 300, marginInline: 'auto' }}>
                You have offered today’s prayers. May the rest of the day be steady, kind, and
                clear.
              </p>
              <div className="badge success" style={{ alignSelf: 'center', marginTop: 8 }}>
                Streak · {practice.streak} day{practice.streak === 1 ? '' : 's'}
              </div>
            </div>
            <button type="button" className="btn btn-primary btn-block" onClick={onFinished}>
              Return home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
