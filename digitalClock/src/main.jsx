import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DigitalClock from './components/DigitalClock'
import Toggle from './components/Toggle'
import './index.css'
import './styles/Toggle.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toggle />
    <DigitalClock />
  </StrictMode>,
)
