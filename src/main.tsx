import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Certificates from './pages/Certificates'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.pathname.startsWith('/certificates') ? <Certificates /> : <App />}
  </StrictMode>,
)
