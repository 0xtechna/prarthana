import { motion } from 'framer-motion'

export type TabId = 'today' | 'library' | 'journey'

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'today', label: 'Today', icon: '☀' },
  { id: 'library', label: 'Library', icon: '📖' },
  { id: 'journey', label: 'Journey', icon: '✨' },
]

interface BottomNavProps {
  active: TabId
  onChange: (tab: TabId) => void
}

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {TABS.map((tab) => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            type="button"
            className={`nav-item${isActive ? ' active' : ''}`}
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
          >
            <motion.span
              className="icon"
              animate={isActive ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.35 }}
            >
              {tab.icon}
            </motion.span>
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
