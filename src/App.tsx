import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Ambient from './components/Ambient'
import BottomNav, { type TabId } from './components/BottomNav'
import { getPrayerById, type DeityId } from './data/prayers'
import { usePractice } from './hooks/usePractice'
import JourneyScreen from './screens/JourneyScreen'
import LibraryScreen from './screens/LibraryScreen'
import MorningFlow from './screens/MorningFlow'
import ReciteScreen from './screens/ReciteScreen'
import TodayScreen from './screens/TodayScreen'

type Overlay = { type: 'none' } | { type: 'morning' } | { type: 'prayer'; id: string }

function stateFromHash(): { tab: TabId; overlay: Overlay } {
  const hash = window.location.hash.replace(/^#\/?/, '')
  if (hash === 'morning') return { tab: 'today', overlay: { type: 'morning' } }
  if (hash.startsWith('prayer/')) {
    return { tab: 'library', overlay: { type: 'prayer', id: decodeURIComponent(hash.slice(7)) } }
  }
  if (hash === 'prayers' || hash === 'library') return { tab: 'library', overlay: { type: 'none' } }
  if (hash === 'journey') return { tab: 'journey', overlay: { type: 'none' } }
  return { tab: 'today', overlay: { type: 'none' } }
}

function tabHash(tab: TabId) {
  return tab === 'library' ? '#/prayers' : `#/${tab}`
}

export default function App() {
  const initial = stateFromHash()
  const practice = usePractice()
  const recordOpenedPrayer = practice.recordOpenedPrayer
  const reduceMotion = useReducedMotion()
  const [tab, setTab] = useState<TabId>(initial.tab)
  const [overlay, setOverlay] = useState<Overlay>(initial.overlay)
  const [libraryDeity, setLibraryDeity] = useState<DeityId | 'all'>('all')

  useEffect(() => {
    if (!window.location.hash) window.history.replaceState({ prarthana: true }, '', '#/today')
    const sync = () => {
      const next = stateFromHash()
      setTab(next.tab)
      setOverlay(next.overlay)
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const changeTab = useCallback((nextTab: TabId) => {
    setTab(nextTab)
    setOverlay({ type: 'none' })
    window.history.pushState({ prarthana: true, tab: nextTab }, '', tabHash(nextTab))
  }, [])

  const openPrayer = useCallback((id: string) => {
    recordOpenedPrayer(id)
    setOverlay({ type: 'prayer', id })
    window.history.pushState({ prarthana: true, overlay: true }, '', `#/prayer/${encodeURIComponent(id)}`)
  }, [recordOpenedPrayer])

  const openMorning = useCallback(() => {
    setOverlay({ type: 'morning' })
    window.history.pushState({ prarthana: true, overlay: true }, '', '#/morning')
  }, [])

  const closeOverlay = useCallback(() => {
    if (window.history.state?.overlay) {
      window.history.back()
      return
    }
    setOverlay({ type: 'none' })
    window.history.replaceState({ prarthana: true, tab }, '', tabHash(tab))
  }, [tab])

  const browseDeity = useCallback((id: DeityId | 'all') => {
    setLibraryDeity(id)
    changeTab('library')
  }, [changeTab])

  const activePrayer = overlay.type === 'prayer' ? getPrayerById(overlay.id) : undefined

  useEffect(() => {
    if (overlay.type === 'prayer' && !activePrayer) {
      setOverlay({ type: 'none' })
      setTab('library')
      window.history.replaceState({ prarthana: true, tab: 'library' }, '', '#/prayers')
    }
  }, [overlay, activePrayer])

  return (
    <div className="app-shell">
      <Ambient />

      <div className="tab-stack">
        <section className="tab-panel" hidden={tab !== 'today'} aria-hidden={tab !== 'today'}>
          <TodayScreen
            practice={practice}
            onStartMorning={openMorning}
            onOpenPrayer={openPrayer}
            onBrowseDeity={browseDeity}
          />
        </section>
        <section className="tab-panel" hidden={tab !== 'library'} aria-hidden={tab !== 'library'}>
          <LibraryScreen
            practice={practice}
            onOpenPrayer={openPrayer}
            selectedDeity={libraryDeity}
            onDeityChange={setLibraryDeity}
          />
        </section>
        <section className="tab-panel" hidden={tab !== 'journey'} aria-hidden={tab !== 'journey'}>
          <JourneyScreen practice={practice} onOpenPrayer={openPrayer} />
        </section>
      </div>

      {overlay.type === 'none' && <BottomNav active={tab} onChange={changeTab} />}

      <AnimatePresence>
        {overlay.type === 'morning' && (
          <motion.div
            key="morning-flow"
            className="app-overlay"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MorningFlow practice={practice} onClose={closeOverlay} onFinished={closeOverlay} />
          </motion.div>
        )}

        {overlay.type === 'prayer' && activePrayer && (
          <motion.div
            key={`prayer-${activePrayer.id}`}
            className="app-overlay prayer-overlay"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.26 }}
          >
            <ReciteScreen prayer={activePrayer} practice={practice} onBack={closeOverlay} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
