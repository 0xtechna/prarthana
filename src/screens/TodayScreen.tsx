import { motion } from 'framer-motion'
import ProgressRing from '../components/ProgressRing'
import { getMorningSequence, MORNING_TOTAL_MINUTES } from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'

interface TodayScreenProps {
  practice: PracticeApi
  onStartMorning: () => void
  onOpenPrayer: (id: string) => void
}

function greeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function dateLabel(): string {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export default function TodayScreen({ practice, onStartMorning, onOpenPrayer }: TodayScreenProps) {
  const sequence = getMorningSequence()
  const { streak, isTodayComplete } = practice

  return (
    <div className="page stack-lg">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          Prarthana
        </div>
        <h1 className="h1">
          {greeting()}
          <br />
          <span style={{ color: 'var(--gold-bright)' }}>after your shower</span>
        </h1>
        <p className="body" style={{ marginTop: 10 }}>
          {dateLabel()} · A calm Telugu & Kannada morning rhythm, in English.
        </p>
      </motion.header>

      <motion.section
        className="card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.45 }}
        style={{
          background:
            'linear-gradient(145deg, rgba(232,168,32,0.14) 0%, rgba(30,15,50,0.6) 45%, rgba(155,127,212,0.12) 100%)',
        }}
      >
        <div className="row-between" style={{ alignItems: 'flex-start' }}>
          <div style={{ flex: 1, paddingRight: 8 }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>
              Morning practice
            </div>
            <h2 className="h2" style={{ marginBottom: 8 }}>
              {isTodayComplete ? 'Today is complete' : 'Seven sacred steps'}
            </h2>
            <p className="body" style={{ marginBottom: 14 }}>
              {isTodayComplete
                ? 'You have already offered today’s morning prayers. You may recite again anytime from the library.'
                : `About ${MORNING_TOTAL_MINUTES} minutes · Ganesha, Gayatri, Surya, Shiva, Venkateswara & peace for all.`}
            </p>
            {isTodayComplete ? (
              <span className="badge success">✓ Completed today</span>
            ) : (
              <span className="badge">{sequence.length} prayers</span>
            )}
          </div>
          <ProgressRing value={streak} max={Math.max(streak, 7)} label="streak" />
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="button" className="btn btn-primary btn-block" onClick={onStartMorning}>
            <span className="lotus-mark" style={{ fontSize: 20 }}>
              🪷
            </span>
            {isTodayComplete ? 'Recite morning sequence again' : 'Begin morning prayers'}
          </button>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16, duration: 0.45 }}
        className="stack"
      >
        <div className="row-between">
          <h2 className="h3">Today’s sequence</h2>
          <span className="muted">tap any prayer</span>
        </div>
        {sequence.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            className="card-soft"
            style={{ textAlign: 'left', width: '100%' }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onOpenPrayer(p.id)}
          >
            <div className="row">
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  display: 'grid',
                  placeItems: 'center',
                  background: 'var(--gold-soft)',
                  border: '1px solid var(--gold-border)',
                  color: 'var(--gold-bright)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: 16,
                  flexShrink: 0,
                }}
              >
                {p.morningSequence}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{p.title}</div>
                <div className="muted" style={{ marginTop: 2 }}>
                  {p.deity} · {p.minutes} min
                </div>
              </div>
              <span style={{ color: 'var(--gold)', fontSize: 18 }}>›</span>
            </div>
          </motion.button>
        ))}
      </motion.section>

      <motion.section
        className="card-soft"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
      >
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          How to use
        </div>
        <p className="body" style={{ fontSize: 14 }}>
          After your shower, stand or sit quietly. Take three slow breaths. Begin the sequence —
          read each line with a calm heart. Meanings are always available if you want to
          understand as you recite.
        </p>
      </motion.section>
    </div>
  )
}
