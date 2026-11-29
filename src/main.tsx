import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import type { ComponentType } from 'react'
import Certificates from './pages/Certificates'
import Events from './pages/Events'
import './index.css'

const pages: Record<string, ComponentType> = { '/certificates': Certificates, '/events': Events }
const Page = pages[location.pathname.replace(/\/$/, '')] ?? App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
