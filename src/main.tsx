import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { captureAttribution } from './lib/attribution'

/**
 * Before the router mounts, and before anything can navigate. The `utm_*` parameters live on
 * the landing URL only — the first client-side navigation replaces the query string — so this
 * has to run at boot, not when the enquiry form renders.
 */
captureAttribution()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
