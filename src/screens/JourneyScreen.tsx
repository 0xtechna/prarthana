import { motion } from 'framer-motion'
import ProgressRing from '../components/ProgressRing'
import type { PracticeApi } from '../hooks/usePractice'
import { prayers } from '../data/prayers'

interface JourneyScreenProps {
  practice: PracticeApi
}

function lastNDays(n: number): { key: string; label: string }[] {
  const out: { key: string; label: string }[] = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const label = d.toLocaleDateString('en-IN', { weekday: 'short' }).slice(0, 2)
    out.push({ key, label })
  }
  return out
}

export default function JourneyScreen({ practice }: JourneyScreenProps) {
  const { streak, state, isTodayComplete } = practice
  const days = lastNDays(14)
  const completedSet = new Set(state.completedDays)
  const weekCount = days.slice(-7).filter((d) => completedSet.has(d.key)).length

  return (
    <div className="page stack-lg">
      <motion.header initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          Your journey
        </div>
        <h1 className="h1" style={{ fontSize: '2.1rem' }}>
          Steady devotion
        </h1>
        <p className="body" style={{ marginTop: 8 }}>
          Consistency matters more than length. A short sincere prayer every morning shapes the
          whole day.
        </p>
      </motion.header>

      <motion.section
        className="card"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
      >
        <div className="row" style={{ gap: 20 }}>
          <ProgressRing value={streak} max={Math.max(streak, 7)} label="streak" size={100} />
          <div style={{ flex: 1 }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>
              Current streak
            </div>
            <h2 className="h2" style={{ marginBottom: 6 }}>
              {streak === 0 ? 'Start today' : `${streak} day${streak === 1 ? '' : 's'}`}
            </h2>
            <p className="body" style={{ fontSize: 14 }}>
              {isTodayComplete
                ? 'Morning practice done. Come back tomorrow with the same gentle rhythm.'
                : 'Complete the morning sequence after your shower to grow the streak.'}
            </p>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="card-soft"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.14 }}
      >
        <div className="row-between" style={{ marginBottom: 14 }}>
          <h3 className="h3">Last 14 days</h3>
          <span className="muted">{weekCount}/7 this week</span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 8,
          }}
        >
          {days.map((d, i) => {
            const done = completedSet.has(d.key)
            return (
              <motion.div
                key={d.key}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.16 + i * 0.03 }}
                style={{ textAlign: 'center' }}
              >
                <div
                  style={{
                    height: 36,
                    borderRadius: 10,
                    background: done
                      ? 'linear-gradient(145deg, #f0c14a, #c48912)'
                      : 'rgba(255,248,240,0.06)',
                    border: done ? 'none' : '1px solid rgba(255,248,240,0.08)',
                    boxShadow: done ? '0 0 14px rgba(232,168,32,0.35)' : 'none',
                    marginBottom: 4,
                  }}
                />
                <span className="muted" style={{ fontSize: 11 }}>
                  {d.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
        }}
      >
        <div className="card-soft" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Mornings</div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: 'var(--gold-bright)',
              marginTop: 4,
            }}
          >
            {state.completedDays.length}
          </div>
          <div className="muted">completed</div>
        </div>
        <div className="card-soft" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Recitations</div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: 'var(--gold-bright)',
              marginTop: 4,
            }}
          >
            {state.totalRecitations}
          </div>
          <div className="muted">total</div>
        </div>
        <div className="card-soft" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Favorites</div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: 'var(--gold-bright)',
              marginTop: 4,
            }}
          >
            {state.favorites.length}
          </div>
          <div className="muted">saved</div>
        </div>
        <div className="card-soft" style={{ textAlign: 'center' }}>
          <div className="eyebrow">Library</div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: 'var(--gold-bright)',
              marginTop: 4,
            }}
          >
            {prayers.length}
          </div>
          <div className="muted">prayers</div>
        </div>
      </div>

      <section className="card">
        <div className="eyebrow" style={{ marginBottom: 8 }}>
          A note for dad
        </div>
        <p className="body-lg" style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
          “A short prayer after bathing cleans the mind the way water cleans the body. Begin with
          Ganesha, greet the light, and end with peace for all.”
        </p>
      </section>
    </div>
  )
}
