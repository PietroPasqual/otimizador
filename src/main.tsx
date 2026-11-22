import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts.css'
import './base.css'
import './hub/hub.css'
import { Root } from './Root'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
