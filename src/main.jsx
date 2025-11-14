import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PaseInvitado from './components/PaseInvitado.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PaseInvitado />
  </StrictMode>,
)
