import { motion, useReducedMotion } from 'framer-motion'
import PrayerCard from '../components/PrayerCard'
import ProgressRing from '../components/ProgressRing'
import { getPrayerById, prayers } from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'

interface JourneyScreenProps {
  practice: PracticeApi
  onOpenPrayer: (id: string) => void
}

function lastNDays(count: number): { key: string; label: string; fullLabel: string; day: number }[] {
  const days = []
  for (let index = count - 1; index >= 0; index -= 1) {
    const date = new Date()
    date.setHours(12, 0, 0, 0)
    date.setDate(date.getDate() - index)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    days.push({
      key,
      label: date.toLocaleDateString('en-IN', { weekday: 'short' }).slice(0, 2),
      fullLabel: date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }),
      day: date.getDate(),
    })
  }
  return days
}

function nextMilestone(streak: number): number {
  if (streak < 7) return 7
  if (streak < 21) return 21
  return Math.ceil((streak + 1) / 30) * 30
}

export default function JourneyScreen({ practice, onOpenPrayer }: JourneyScreenProps) {
  const reduceMotion = useReducedMotion()
  const days = lastNDays(14)
  const completed = new Set(practice.state.completedDays)
  const weekCount = days.slice(-7).filter((day) => completed.has(day.key)).length
  const saved = practice.state.favorites
    .map(getPrayerById)
    .filter((prayer): prayer is NonNullable<typeof prayer> => Boolean(prayer))
    .slice(0, 4)

  return (
    <div className="page journey-page">
      <motion.header
        className="journey-header"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="eyebrow">Your practice · <span lang="te">మీ సాధన</span></span>
        <h1>A gentle rhythm,<br />made your own.</h1>
        <p>Consistency is not perfection. Every sincere return matters.</p>
      </motion.header>

      <section className="journey-streak-card">
        <div className="streak-copy">
          <span className="eyebrow">Current rhythm</span>
          <h2>{practice.streak === 0 ? 'Begin today' : `${practice.streak} day${practice.streak === 1 ? '' : 's'}`}</h2>
          <p>{practice.isTodayComplete ? 'Today’s morning ritual is complete.' : 'A prayer today will keep the rhythm moving.'}</p>
          <span className={`status-pill${practice.isTodayComplete ? ' complete' : ''}`}>
            {practice.isTodayComplete ? '✓ Offered today' : `${weekCount} of 7 this week`}
          </span>
        </div>
        <ProgressRing value={practice.streak} max={nextMilestone(practice.streak)} label="day" size={104} />
      </section>

      <section className="practice-calendar" aria-labelledby="calendar-heading">
        <div className="section-heading">
          <div><span className="eyebrow">Last two weeks</span><h2 id="calendar-heading">Your mornings</h2></div>
          <span>{practice.state.completedDays.length} total</span>
        </div>
        <div className="calendar-grid">
          {days.map((day, index) => {
            const done = completed.has(day.key)
            return (
              <motion.div
                key={day.key}
                className={done ? 'done' : ''}
                role="img"
                aria-label={`${day.fullLabel}: ${done ? 'morning ritual completed' : 'no ritual recorded'}`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: Math.min(index * 0.02, 0.16) }}
              >
                <small>{day.label}</small>
                <span>{done ? '✓' : day.day}</span>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="journey-stats" aria-label="Practice totals">
        <article><span>{practice.state.totalRecitations}</span><small>Prayers recited</small></article>
        <article><span>{practice.state.favorites.length}</span><small>Saved prayers</small></article>
        <article><span>{prayers.length}</span><small>In the library</small></article>
      </section>

      {saved.length > 0 ? (
        <section className="section-block">
          <div className="section-heading">
            <div><span className="eyebrow">Close to your heart</span><h2>Saved prayers</h2></div>
          </div>
          <div className="prayer-list">
            {saved.map((prayer) => (
              <PrayerCard
                key={prayer.id}
                prayer={prayer}
                compact
                favorite
                onOpen={() => onOpenPrayer(prayer.id)}
                onToggleFavorite={() => practice.toggleFavorite(prayer.id)}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="saved-invitation">
          <span aria-hidden="true">♡</span>
          <div><h2>Build your own prayer shelf</h2><p>Tap the heart on any prayer to keep it close here.</p></div>
        </section>
      )}

      <blockquote className="journey-quote">
        <span aria-hidden="true">“</span>
        <p>A short prayer cleans the mind the way water cleans the body.</p>
        <cite>A home reminder</cite>
      </blockquote>
    </div>
  )
}
