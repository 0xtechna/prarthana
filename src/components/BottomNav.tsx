import { motion, useReducedMotion } from 'framer-motion'

export type TabId = 'today' | 'library' | 'journey'

const TABS: { id: TabId; label: string; telugu: string; symbol: string }[] = [
  { id: 'today', label: 'Today', telugu: 'నేడు', symbol: 'ఓం' },
  { id: 'library', label: 'Prayers', telugu: 'ప్రార్థనలు', symbol: 'శ్రీ' },
  { id: 'journey', label: 'Journey', telugu: 'సాధన', symbol: '✦' },
]

interface BottomNavProps {
  active: TabId
  onChange: (tab: TabId) => void
}

export default function BottomNav({ active, onChange }: BottomNavProps) {
  const reduceMotion = useReducedMotion()

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {TABS.map((tab) => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            className={`nav-item${isActive ? ' active' : ''}`}
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`${tab.label}, ${tab.telugu}`}
          >
            {isActive && (
              <motion.span
                className="nav-active-pill"
                layoutId="nav-active"
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', bounce: 0.16, duration: 0.45 }}
              />
            )}
            <span className="nav-symbol" aria-hidden="true">{tab.symbol}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
