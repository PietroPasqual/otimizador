import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { useStore } from './state/store'
import { viewFromHash } from './ui/routes'
import './fonts.css'
import './styles.css'

// o endereço manda na página aberta (link direto para #/discos, por exemplo), antes do primeiro desenho
const initialView = viewFromHash(window.location.hash)
if (initialView) useStore.setState({ view: initialView })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
