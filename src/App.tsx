import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Ambient from './components/Ambient'
import BottomNav, { type TabId } from './components/BottomNav'
import { getPrayerById } from './data/prayers'
import { usePractice } from './hooks/usePractice'
import JourneyScreen from './screens/JourneyScreen'
import LibraryScreen from './screens/LibraryScreen'
import MorningFlow from './screens/MorningFlow'
import ReciteScreen from './screens/ReciteScreen'
import TodayScreen from './screens/TodayScreen'

type Overlay =
  | { type: 'none' }
  | { type: 'morning' }
  | { type: 'prayer'; id: string }

export default function App() {
  const practice = usePractice()
  const [tab, setTab] = useState<TabId>('today')
  const [overlay, setOverlay] = useState<Overlay>({ type: 'none' })

  const openPrayer = (id: string) => setOverlay({ type: 'prayer', id })
  const closeOverlay = () => setOverlay({ type: 'none' })

  const activePrayer =
    overlay.type === 'prayer' ? getPrayerById(overlay.id) : undefined

  return (
    <div className="app-shell">
      <Ambient />

      <AnimatePresence mode="wait">
        {tab === 'today' && overlay.type === 'none' && (
          <motion.div
            key="today"
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <TodayScreen
              practice={practice}
              onStartMorning={() => setOverlay({ type: 'morning' })}
              onOpenPrayer={openPrayer}
            />
          </motion.div>
        )}
        {tab === 'library' && overlay.type === 'none' && (
          <motion.div
            key="library"
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <LibraryScreen practice={practice} onOpenPrayer={openPrayer} />
          </motion.div>
        )}
        {tab === 'journey' && overlay.type === 'none' && (
          <motion.div
            key="journey"
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <JourneyScreen practice={practice} />
          </motion.div>
        )}
      </AnimatePresence>

      {overlay.type === 'none' && (
        <BottomNav active={tab} onChange={setTab} />
      )}

      <AnimatePresence>
        {overlay.type === 'morning' && (
          <motion.div
            key="morning-flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'absolute', inset: 0, zIndex: 40 }}
          >
            <MorningFlow
              practice={practice}
              onClose={closeOverlay}
              onFinished={closeOverlay}
            />
          </motion.div>
        )}

        {overlay.type === 'prayer' && activePrayer && (
          <motion.div
            key={`prayer-${activePrayer.id}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 40,
              background: 'var(--bg)',
            }}
          >
            <Ambient />
            <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>
              <ReciteScreen
                prayer={activePrayer}
                practice={practice}
                onBack={closeOverlay}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
