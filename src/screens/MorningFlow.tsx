import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import DeitySeal from '../components/DeitySeal'
import { getDeityMeta, getMorningSequence } from '../data/prayers'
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
  const savedStep = Math.min(practice.state.morningProgress?.step ?? 0, sequence.length - 1)
  const [phase, setPhase] = useState<Phase>('intro')
  const [step, setStep] = useState(savedStep)
  const [confirmExit, setConfirmExit] = useState(false)
  const reduceMotion = useReducedMotion()
  const prayer = sequence[step]
  const totalMinutes = sequence.reduce((sum, item) => sum + item.minutes, 0)

  const begin = (resume: boolean) => {
    const nextStep = resume ? savedStep : 0
    if (!resume) practice.clearMorningProgress()
    setStep(nextStep)
    practice.setMorningProgress(nextStep)
    setPhase('recite')
  }

  const handlePrayerComplete = () => {
    if (step < sequence.length - 1) {
      const nextStep = step + 1
      setStep(nextStep)
      practice.setMorningProgress(nextStep)
      return
    }
    practice.completeMorning()
    setPhase('complete')
  }

  return (
    <div className="ritual-shell" role="dialog" aria-modal="true" aria-label="Morning prayer practice">
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'intro' && (
          <motion.div
            key="intro"
            className="page page-full ritual-intro"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          >
            <header className="row-between">
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close morning practice">
                <span aria-hidden="true">×</span>
              </button>
              <span className="ritual-label"><span lang="te">ఉదయ ప్రార్థన</span> · Morning ritual</span>
            </header>

            <section className="ritual-hero">
              <div className="diya-mark" aria-hidden="true">
                <span className="diya-flame" />
                <span className="diya-bowl" />
              </div>
              <span className="eyebrow">A quiet beginning</span>
              <h1>Seven sacred steps.<br /><em>One steady heart.</em></h1>
              <p>{sequence.length} prayers · about {totalMinutes} minutes · Telugu or Roman script</p>
            </section>

            <ol className="ritual-list">
              {sequence.map((item, index) => (
                <li key={item.id} className={savedStep === index && practice.state.morningProgress ? 'resume-point' : ''}>
                  <DeitySeal deity={getDeityMeta(item)} size="sm" />
                  <span><strong>{item.title}</strong><small>{item.deity}</small></span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </li>
              ))}
            </ol>

            <footer className="ritual-start-actions">
              {practice.state.morningProgress && savedStep > 0 && (
                <button type="button" className="btn btn-ghost btn-block" onClick={() => begin(false)}>
                  Start again
                </button>
              )}
              <button type="button" className="btn btn-primary btn-block" onClick={() => begin(Boolean(practice.state.morningProgress))}>
                {practice.state.morningProgress && savedStep > 0
                  ? `Continue from prayer ${savedStep + 1}`
                  : 'Begin morning prayers'}
              </button>
            </footer>
          </motion.div>
        )}

        {phase === 'recite' && prayer && (
          <motion.div
            key={`ritual-${prayer.id}`}
            className="ritual-reciting"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
          >
            <div className="ritual-progress-header">
              <div className="ritual-progress-track">
                <span style={{ width: `${((step + 1) / sequence.length) * 100}%` }} />
              </div>
              <p>Morning ritual · {step + 1} of {sequence.length}</p>
            </div>
            <ReciteScreen
              prayer={prayer}
              practice={practice}
              embedded
              onBack={() => setConfirmExit(true)}
              onComplete={handlePrayerComplete}
              completeLabel={step < sequence.length - 1 ? 'Next prayer' : 'Complete ritual'}
            />
          </motion.div>
        )}

        {phase === 'complete' && (
          <motion.div
            key="complete"
            className="page page-full ritual-complete"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="completion-rays" aria-hidden="true"><span>ఓం</span></div>
            <span className="eyebrow">Morning complete</span>
            <h1 lang="te">శుభోదయం</h1>
            <h2>A beautiful beginning</h2>
            <p>May your thoughts be clear, your work honest, and your home peaceful today.</p>
            <span className="streak-badge">{practice.streak} day gentle rhythm</span>
            <button type="button" className="btn btn-primary btn-block" onClick={onFinished}>Return home</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {confirmExit && (
          <motion.div
            className="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConfirmExit(false)}
          >
            <motion.section
              className="bottom-sheet"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="exit-title"
              initial={reduceMotion ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { y: '100%' }}
              onClick={(event) => event.stopPropagation()}
            >
              <span className="sheet-handle" aria-hidden="true" />
              <h2 id="exit-title">Pause this ritual?</h2>
              <p>Your place at prayer {step + 1} will be saved on this device.</p>
              <button type="button" className="btn btn-primary btn-block" onClick={onClose}>Save & leave</button>
              <button type="button" className="btn btn-ghost btn-block" onClick={() => setConfirmExit(false)}>Keep praying</button>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
