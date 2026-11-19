import { useState } from 'react'
import { App } from './App'
// tema do ZZZ: baixado só quando uma página do ZZZ abre (a página inicial e os outros jogos não precisam dele)
import './zzz.css'
import { useStore } from './state/store'
import { viewFromHash } from './ui/routes'

/** O endereço manda na página aberta (link direto para #/discos, ou vindo da página inicial). */
function syncViewFromHash() {
  const v = viewFromHash(window.location.hash)
  if (v && useStore.getState().view !== v) useStore.setState({ view: v })
  return true
}

/** O otimizador de Zenless Zone Zero, carregado só quando alguém abre uma página dele. */
export default function ZzzSection() {
  // uma vez por montagem e antes do primeiro desenho do App: ele compara a página salva com o endereço e, se fossem
  // diferentes, empurraria a página antiga para o histórico (nenhum componente do ZZZ está montado ainda, então
  // mudar o estado aqui não atualiza ninguém no meio do desenho)
  useState(syncViewFromHash)
  return <App />
}
