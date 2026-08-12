import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { validatePrayerCatalog } from './data/prayers.ts'

if (import.meta.env.DEV) {
  const catalogIssues = validatePrayerCatalog()
  if (catalogIssues.length) throw new Error(`Prayer catalog validation failed:\n${catalogIssues.join('\n')}`)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
