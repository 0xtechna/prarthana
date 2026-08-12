import { motion, useReducedMotion } from 'framer-motion'
import DeitySeal from '../components/DeitySeal'
import PrayerCard from '../components/PrayerCard'
import ProgressRing from '../components/ProgressRing'
import {
  DEITIES,
  getDeityMeta,
  getMorningSequence,
  getPrayerById,
  getWeekdayPrayers,
  MORNING_TOTAL_MINUTES,
  type DeityId,
} from '../data/prayers'
import type { PracticeApi } from '../hooks/usePractice'

interface TodayScreenProps {
  practice: PracticeApi
  onStartMorning: () => void
  onOpenPrayer: (id: string) => void
  onBrowseDeity: (id: DeityId | 'all') => void
}

function dayGreeting(): { english: string; telugu: string } {
  const hour = new Date().getHours()
  if (hour < 12) return { english: 'Good morning', telugu: 'శుభోదయం' }
  if (hour < 17) return { english: 'Good afternoon', telugu: 'శుభ మధ్యాహ్నం' }
  return { english: 'Good evening', telugu: 'శుభ సాయంత్రం' }
}

function dateLabel(): string {
  return new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
}

function nextMilestone(streak: number): number {
  if (streak < 7) return 7
  if (streak < 21) return 21
  return Math.ceil((streak + 1) / 30) * 30
}

const BROWSE_DEITIES = DEITIES.filter((deity) =>
  ['ganesha', 'venkateswara', 'shiva', 'durga', 'lakshmi', 'hanuman', 'rama', 'krishna', 'subrahmanya', 'saraswati'].includes(deity.id),
)

export default function TodayScreen({ practice, onStartMorning, onOpenPrayer, onBrowseDeity }: TodayScreenProps) {
  const greeting = dayGreeting()
  const reduceMotion = useReducedMotion()
  const dailyPrayers = getWeekdayPrayers()
  const featured = dailyPrayers[0] ?? getMorningSequence()[0]
  const featuredDeity = getDeityMeta(featured)
  const recents = practice.state.recentPrayerIds
    .map(getPrayerById)
    .filter((prayer): prayer is NonNullable<typeof prayer> => Boolean(prayer))
    .slice(0, 3)

  return (
    <div className="page today-page">
      <motion.header
        className="today-header"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <span className="brand-word">Prarthana</span>
          <span className="brand-telugu" lang="te">ప్రార్థన</span>
        </div>
        <div className="date-pill">{dateLabel()}</div>
      </motion.header>

      <section className="greeting-block">
        <span lang="te">{greeting.telugu}</span>
        <h1>{greeting.english}</h1>
        <p>A little stillness can shape the whole day.</p>
      </section>

      <motion.section
        className="morning-hero"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.06 }}
      >
        <div className="hero-pattern" aria-hidden="true"><span>ఓం</span></div>
        <div className="hero-topline">
          <span className="eyebrow">Your daily ritual</span>
          <span>{MORNING_TOTAL_MINUTES} min</span>
        </div>
        <div className="hero-content">
          <div>
            <h2>{practice.isTodayComplete ? 'Morning prayers offered' : 'Begin in quiet devotion'}</h2>
            <p>{practice.isTodayComplete ? 'Return whenever your heart wants another moment of prayer.' : 'Seven familiar prayers, guided one verse at a time.'}</p>
          </div>
          <ProgressRing value={practice.streak} max={nextMilestone(practice.streak)} label="day" size={78} />
        </div>
        <button type="button" className="btn btn-primary btn-block" onClick={onStartMorning}>
          <span aria-hidden="true">{practice.isTodayComplete ? '↻' : '✦'}</span>
          {practice.state.morningProgress
            ? `Continue prayer ${practice.state.morningProgress.step + 1} of 7`
            : practice.isTodayComplete
              ? 'Pray the ritual again'
              : 'Begin morning ritual'}
        </button>
      </motion.section>

      <section className="section-block">
        <div className="section-heading">
          <div><span className="eyebrow">For this day</span><h2>Today’s sacred focus</h2></div>
          <span className="weekday-dot">{new Date().toLocaleDateString('en-IN', { weekday: 'long' })}</span>
        </div>
        <button type="button" className="daily-focus-card" onClick={() => onOpenPrayer(featured.id)}>
          <DeitySeal deity={featuredDeity} size="lg" />
          <span className="daily-focus-copy">
            <small>{featuredDeity.telugu} · {featured.minutes} min</small>
            <strong>{featured.title}</strong>
            <span>{featured.why}</span>
          </span>
          <span className="focus-arrow" aria-hidden="true">↗</span>
        </button>
        {dailyPrayers.length > 1 && (
          <div className="mini-prayer-row" aria-label="More prayers for today">
            {dailyPrayers.slice(1, 4).map((prayer) => (
              <button key={prayer.id} type="button" onClick={() => onOpenPrayer(prayer.id)}>
                <DeitySeal deity={getDeityMeta(prayer)} size="sm" />
                <span><strong>{prayer.title}</strong><small>{prayer.minutes} min</small></span>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="section-block deity-browse-section">
        <div className="section-heading">
          <div><span className="eyebrow">Find your path</span><h2>Browse by deity</h2></div>
          <button type="button" onClick={() => onBrowseDeity('all')}>View all</button>
        </div>
        <div className="deity-carousel">
          {BROWSE_DEITIES.map((deity) => (
            <button key={deity.id} type="button" onClick={() => onBrowseDeity(deity.id)}>
              <DeitySeal deity={deity} />
              <strong>{deity.name}</strong>
              <small lang="te">{deity.telugu}</small>
            </button>
          ))}
        </div>
      </section>

      {recents.length > 0 && (
        <section className="section-block">
          <div className="section-heading">
            <div><span className="eyebrow">Return gently</span><h2>Recently opened</h2></div>
          </div>
          <div className="prayer-list">
            {recents.map((prayer) => (
              <PrayerCard
                key={prayer.id}
                prayer={prayer}
                compact
                favorite={practice.isFavorite(prayer.id)}
                onOpen={() => onOpenPrayer(prayer.id)}
                onToggleFavorite={() => practice.toggleFavorite(prayer.id)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="gentle-note">
        <span aria-hidden="true">ఓం</span>
        <p>There is no perfect way to pray. A sincere minute is enough for today.</p>
      </section>
    </div>
  )
}
