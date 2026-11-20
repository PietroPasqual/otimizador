import type { Evaluation } from '../app/evaluate'
import { agentAccent, agentPortrait, discSetImage, elementIcon, rankIcon, specialtyIcon, wengineImage } from '../games/zzz/assets'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY, ATTRIBUTE_LABELS, SPECIALTY_LABELS, WENGINE_BY_KEY } from '../games/zzz/data'
import { MAIN_LABELS, mainStatValue, SUB_LABELS, subStatValue } from '../games/zzz/discs'
import { attrDmgKey, IDX } from '../games/zzz/layout'
import type { Grade } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import { DISC_SLOTS } from '../games/zzz/types'
import { ATTRIBUTE_COLOR, fmtDmg, fmtInt, fmtOne, fmtPct } from './format'
import { progressText } from './progress'

const GRADE_COLOR: Record<string, string> = {
  PHAETHON: '#f9d423',
  'WTF+': '#ff5f6d',
  WTF: '#ff7b54',
  'SSS+': '#ff9f43',
  SSS: '#f7b731',
  'SS+': '#d4ff2a',
  SS: '#c7f41f',
  'S+': '#9be564',
  S: '#78d672',
  'A+': '#4ecdc4',
  A: '#45b7d1',
  'B+': '#6c9bff',
  B: '#7f8fa6',
}

function gradeColor(g: Grade | string): string {
  return GRADE_COLOR[g] ?? '#9aa4b2'
}

function loadImg(src: string | null | undefined, timeoutMs = 2500): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null)
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    const timer = setTimeout(() => resolve(null), timeoutMs)
    img.onload = () => {
      clearTimeout(timer)
      resolve(img)
    }
    img.onerror = () => {
      clearTimeout(timer)
      resolve(null)
    }
    img.src = src
  })
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function fmtSubVal(k: string, v: number): string {
  return k.endsWith('_') ? fmtPct(v) : fmtInt(v)
}

/** Fontes do site: a condensada itálica do ZZZ para títulos e números, a Archivo para o texto. */
const DISPLAY = "'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif"
const BODY = "'Archivo', system-ui, sans-serif"

/** Garante as fontes do site carregadas antes de desenhar (o canvas não espera por elas sozinho). */
async function loadFonts(): Promise<void> {
  if (!('fonts' in document)) return
  const wanted = [`italic 900 40px ${DISPLAY}`, `italic 800 20px ${DISPLAY}`, `italic 700 14px ${DISPLAY}`, `800 16px ${BODY}`, `600 13px ${BODY}`]
  try {
    await Promise.race([Promise.all(wanted.map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2000))])
  } catch {
    // sem as fontes, o cartão sai com as do sistema
  }
}

/** Corta o texto com reticências para caber em `maxW` (pela largura real, não pelo número de letras). */
function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (ctx.measureText(text).width <= maxW) return text
  let t = text
  while (t.length > 1 && ctx.measureText(`${t}…`).width > maxW) t = t.slice(0, -1)
  return `${t.trimEnd()}…`
}

/** Selo de nota com largura pelo texto (PHAETHON é bem mais largo que A+). Devolve a largura usada. */
function gradeBadge(ctx: CanvasRenderingContext2D, g: string, right: number, y: number, h = 24, size = 14): number {
  ctx.font = `italic 900 ${size}px ${DISPLAY}`
  const w = Math.max(42, Math.ceil(ctx.measureText(g).width) + 18)
  const x = right - w
  const c = gradeColor(g)
  roundRect(ctx, x, y, w, h, 6)
  ctx.fillStyle = `${c}22`
  ctx.fill()
  ctx.strokeStyle = `${c}aa`
  ctx.lineWidth = 1.2
  ctx.stroke()
  ctx.fillStyle = c
  ctx.textAlign = 'center'
  ctx.fillText(g, x + w / 2, y + h / 2 + size * 0.36)
  ctx.textAlign = 'left'
  return w
}

/** Barra fina de progresso (0..1) com trilho, na cor dada. */
function bar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, frac: number, color: string) {
  roundRect(ctx, x, y, w, h, h / 2)
  ctx.fillStyle = 'rgba(255,255,255,0.08)'
  ctx.fill()
  const fw = Math.max(h, Math.min(1, Math.max(0, frac)) * w)
  roundRect(ctx, x, y, fw, h, h / 2)
  ctx.fillStyle = color
  ctx.fill()
}

/** Marca do Helper (o brilho de quatro pontas), em gradiente azul, roxo e dourado. */
function helperMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const s = size / 32
  const g = ctx.createLinearGradient(x + 4 * s, y + 4 * s, x + 28 * s, y + 28 * s)
  g.addColorStop(0, '#7cb8ff')
  g.addColorStop(0.5, '#c39bff')
  g.addColorStop(1, '#ffd06b')
  ctx.beginPath()
  ctx.moveTo(x + 16 * s, y + 1.5 * s)
  ctx.bezierCurveTo(x + 17.2 * s, y + 8.9 * s, x + 20.9 * s, y + 13.6 * s, x + 30.5 * s, y + 16 * s)
  ctx.bezierCurveTo(x + 20.9 * s, y + 18.4 * s, x + 17.2 * s, y + 23.1 * s, x + 16 * s, y + 30.5 * s)
  ctx.bezierCurveTo(x + 14.8 * s, y + 23.1 * s, x + 11.1 * s, y + 18.4 * s, x + 1.5 * s, y + 16 * s)
  ctx.bezierCurveTo(x + 11.1 * s, y + 13.6 * s, x + 14.8 * s, y + 8.9 * s, x + 16 * s, y + 1.5 * s)
  ctx.closePath()
  ctx.fillStyle = g
  ctx.fill()
}

/** Escala de exportação: o cartão é desenhado em 1440×820 e sai em 2x (2880×1640), nítido em telas de celular. */
const EXPORT_SCALE = 2

/** Renderiza um cartão visual 16:9 (1440×820, exportado em 2x) da build do agente em Canvas 2D e retorna o Blob PNG. */
export async function renderBuildCardPng(ev: Evaluation): Promise<Blob> {
  const agent = AGENT_BY_KEY[ev.agentKey]
  if (!agent || !ev.detail || !ev.initial || !ev.score) {
    throw new Error('Build incompleta para exportar imagem.')
  }

  const W = 1440
  const H = 820
  const canvas = document.createElement('canvas')
  canvas.width = W * EXPORT_SCALE
  canvas.height = H * EXPORT_SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponível no navegador.')
  ctx.scale(EXPORT_SCALE, EXPORT_SCALE)
  ctx.textBaseline = 'alphabetic'

  const accent = agentAccent(ev.agentKey) || ATTRIBUTE_COLOR[agent.attribute] || '#c7f41f'
  // cor do atributo (Gelo ciano, Fogo laranja…): faixa do topo e etiqueta; a do agente fica no brilho e no eco
  const attrColor = ATTRIBUTE_COLOR[agent.attribute] || accent
  const wengine = ev.wengineKey ? WENGINE_BY_KEY[ev.wengineKey] : null
  const prog = progressText(ev.progress)
  const overall = ev.composite?.overall ?? ev.score.normalized
  const grade = ev.composite?.grade ?? ev.score.grade
  const LIME = '#c7f41f'

  // Carrega fontes e imagens em paralelo (com fallback silencioso)
  const uniqueSets = [...new Set(ev.discs.map((d) => d.setKey))]
  const [, portraitImg, weImg, elemImg, specImg, rankImg, ...setImgs] = await Promise.all([
    loadFonts(),
    loadImg(agentPortrait(ev.agentKey)),
    loadImg(wengine ? wengineImage(wengine.key) : null),
    loadImg(elementIcon(agent.attribute)),
    loadImg(specialtyIcon(agent.specialty)),
    loadImg(rankIcon(agent.rarity)),
    ...uniqueSets.map((k) => loadImg(discSetImage(k))),
  ])
  const setImgMap = new Map<string, HTMLImageElement | null>()
  uniqueSets.forEach((k, idx) => setImgMap.set(k, (setImgs[idx] as HTMLImageElement | null) ?? null))

  // Fundo escuro, retícula de pontos do ZZZ e brilho do atributo atrás do retrato
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0d0f12')
  bg.addColorStop(0.55, '#12151a')
  bg.addColorStop(1, '#090b0e')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(199, 244, 31, 0.035)'
  for (let py = 14; py < H; py += 12) for (let px = (py / 12) % 2 ? 6 : 0; px < W; px += 12) ctx.fillRect(px, py, 1.4, 1.4)
  const glow = ctx.createRadialGradient(240, 250, 20, 240, 250, 360)
  glow.addColorStop(0, `${accent}55`)
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 620, 640)

  // Faixa de aviso no topo, na cor do atributo do agente (antes era sempre verde-limão)
  ctx.save()
  ctx.fillStyle = attrColor
  ctx.fillRect(0, 0, W, 8)
  ctx.fillStyle = '#111316'
  for (let sx = -20; sx < W + 40; sx += 36) {
    ctx.beginPath()
    ctx.moveTo(sx, 0)
    ctx.lineTo(sx + 16, 0)
    ctx.lineTo(sx + 8, 8)
    ctx.lineTo(sx - 8, 8)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()

  // Painel esquerdo — Retrato + Nome + Nota + W-Engine + Sets
  const leftX = 32
  const leftY = 28
  const leftW = 420
  const leftH = 744
  const portraitH = 380
  roundRect(ctx, leftX, leftY, leftW, leftH, 16)
  ctx.fillStyle = 'rgba(20, 23, 28, 0.94)'
  ctx.fill()
  ctx.strokeStyle = `${accent}55`
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Retrato clipado no topo do painel, com faixas diagonais na cor do atributo atrás
  ctx.save()
  roundRect(ctx, leftX + 1, leftY + 1, leftW - 2, portraitH, 15)
  ctx.clip()
  ctx.fillStyle = `${accent}14`
  for (let k = -6; k < 14; k++) {
    ctx.beginPath()
    ctx.moveTo(leftX + k * 46, leftY)
    ctx.lineTo(leftX + k * 46 + 20, leftY)
    ctx.lineTo(leftX + k * 46 - 160, leftY + portraitH)
    ctx.lineTo(leftX + k * 46 - 180, leftY + portraitH)
    ctx.closePath()
    ctx.fill()
  }
  // eco do nome: o nome enorme só no contorno, atrás do retrato, como os títulos do site
  ctx.font = `italic 900 150px ${DISPLAY}`
  ctx.strokeStyle = `${accent}59`
  ctx.lineWidth = 1.5
  ctx.strokeText(agent.name.toUpperCase(), leftX + 14, leftY + 150)
  if (portraitImg) {
    const scale = Math.max(leftW / portraitImg.width, portraitH / portraitImg.height) * 1.04
    const dw = portraitImg.width * scale
    const dh = portraitImg.height * scale
    ctx.drawImage(portraitImg, leftX + (leftW - dw) / 2, leftY - 6, dw, dh)
  } else {
    ctx.fillStyle = accent
    ctx.font = `italic 900 120px ${DISPLAY}`
    ctx.textAlign = 'center'
    ctx.fillText(agent.name.slice(0, 2).toUpperCase(), leftX + leftW / 2, leftY + 230)
    ctx.textAlign = 'left'
  }
  const fade = ctx.createLinearGradient(0, leftY + portraitH - 200, 0, leftY + portraitH + 2)
  fade.addColorStop(0, 'rgba(20,23,28,0)')
  fade.addColorStop(1, 'rgba(20,23,28,1)')
  ctx.fillStyle = fade
  ctx.fillRect(leftX, leftY + portraitH - 200, leftW, 202)
  ctx.restore()

  // Etiquetas do jogo (rank, atributo e especialidade com os ícones originais), nome e pílula de progresso
  let tx = leftX + 22
  const tagY = leftY + 296
  if (rankImg) {
    ctx.drawImage(rankImg, tx, tagY, 26, 26)
    tx += 32
  }
  const tag = (img: HTMLImageElement | null, label: string, color: string) => {
    ctx.font = `italic 800 15px ${DISPLAY}`
    const w = ctx.measureText(label).width + (img ? 34 : 18)
    roundRect(ctx, tx, tagY + 1, w, 24, 12)
    ctx.fillStyle = 'rgba(8, 9, 12, 0.72)'
    ctx.fill()
    ctx.strokeStyle = `${color}99`
    ctx.lineWidth = 1.2
    ctx.stroke()
    if (img) ctx.drawImage(img, tx + 6, tagY + 4, 18, 18)
    ctx.fillStyle = color
    ctx.fillText(label, tx + (img ? 28 : 9), tagY + 18)
    tx += w + 6
  }
  tag(elemImg as HTMLImageElement | null, ATTRIBUTE_LABELS[agent.attribute].toUpperCase(), attrColor)
  tag(specImg as HTMLImageElement | null, SPECIALTY_LABELS[agent.specialty].toUpperCase(), '#e6ecf5')
  ctx.fillStyle = '#ffffff'
  let nameSize = 56
  ctx.font = `italic 900 ${nameSize}px ${DISPLAY}`
  while (ctx.measureText(agent.name.toUpperCase()).width > leftW - 44 && nameSize > 34) {
    nameSize -= 2
    ctx.font = `italic 900 ${nameSize}px ${DISPLAY}`
  }
  // nome com o desvio de cor dos títulos do ZZZ (rosa e ciano deslocados), branco por cima
  const nm = agent.name.toUpperCase()
  ctx.fillStyle = 'rgba(255, 60, 140, 0.75)'
  ctx.fillText(nm, leftX + 17, leftY + 366)
  ctx.fillStyle = 'rgba(40, 220, 255, 0.75)'
  ctx.fillText(nm, leftX + 23, leftY + 366)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(nm, leftX + 20, leftY + 366)
  ctx.font = `italic 800 15px ${DISPLAY}`
  const progLabel = prog.agent.toUpperCase()
  const progW = ctx.measureText(progLabel).width + 28
  ctx.save()
  ctx.translate(leftX + 22, leftY + 380)
  ctx.transform(1, 0, -0.18, 1, 0, 0)
  ctx.fillStyle = LIME
  ctx.fillRect(4, 0, progW, 26)
  ctx.restore()
  ctx.fillStyle = '#111316'
  ctx.fillText(progLabel, leftX + 34, leftY + 398)

  // Caixa da nota: selo grande, porcentagem, barra até 200% com a marca do benchmark (100%) e verificação
  const gradeY = leftY + 424
  const gc = gradeColor(grade)
  roundRect(ctx, leftX + 20, gradeY, leftW - 40, 124, 12)
  const gbg = ctx.createLinearGradient(leftX + 20, gradeY, leftX + leftW - 20, gradeY)
  gbg.addColorStop(0, `${gc}26`)
  gbg.addColorStop(0.6, 'rgba(11, 13, 16, 0.92)')
  ctx.fillStyle = gbg
  ctx.fill()
  ctx.strokeStyle = `${gc}aa`
  ctx.lineWidth = 1.5
  ctx.stroke()
  // notas do topo (SS ou acima) ganham brilho em volta e um reflexo diagonal
  const topTier = ['PHAETHON', 'WTF+', 'WTF', 'SSS+', 'SSS', 'SS+', 'SS'].includes(grade)
  if (topTier) {
    ctx.save()
    ctx.shadowColor = gc
    ctx.shadowBlur = 22
    roundRect(ctx, leftX + 20, gradeY, leftW - 40, 124, 12)
    ctx.strokeStyle = gc
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.restore()
    ctx.save()
    roundRect(ctx, leftX + 20, gradeY, leftW - 40, 124, 12)
    ctx.clip()
    const sh = ctx.createLinearGradient(leftX + 120, gradeY, leftX + 220, gradeY + 124)
    sh.addColorStop(0, 'rgba(255,255,255,0)')
    sh.addColorStop(0.5, 'rgba(255,255,255,0.10)')
    sh.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sh
    ctx.fillRect(leftX + 20, gradeY, leftW - 40, 124)
    ctx.restore()
  }
  ctx.fillStyle = '#8b95a5'
  ctx.font = `italic 700 13px ${DISPLAY}`
  ctx.fillText('NOTA DA BUILD', leftX + 36, gradeY + 24)
  ctx.fillStyle = gc
  let gs = 62
  ctx.font = `italic 900 ${gs}px ${DISPLAY}`
  while (ctx.measureText(grade).width > 190 && gs > 36) {
    gs -= 2
    ctx.font = `italic 900 ${gs}px ${DISPLAY}`
  }
  ctx.fillText(grade, leftX + 34, gradeY + 74)
  ctx.textAlign = 'right'
  ctx.fillStyle = '#ffffff'
  ctx.font = `italic 900 44px ${DISPLAY}`
  ctx.fillText(fmtPct(overall), leftX + leftW - 36, gradeY + 68)
  ctx.fillStyle = ev.score.verified ? LIME : '#9aa4b2'
  ctx.font = `700 12px ${BODY}`
  ctx.fillText(ev.score.verified ? '✓ Verificado via UID' : 'Discos não verificados', leftX + leftW - 36, gradeY + 90)
  ctx.textAlign = 'left'
  ctx.fillStyle = '#8b95a5'
  ctx.font = `600 12px ${BODY}`
  ctx.fillText(ev.teamValue ? `Valor no time: ${fmtDmg(ev.teamValue.player)}` : `Dano do combo: ${fmtDmg(ev.detail.total)}`, leftX + 36, gradeY + 90)
  const barX = leftX + 36
  const barW = leftW - 72
  bar(ctx, barX, gradeY + 102, barW, 6, overall / 2, gc)
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.fillRect(barX + barW / 2 - 1, gradeY + 99, 2, 12)

  // W-Engine
  const weY = gradeY + 140
  roundRect(ctx, leftX + 20, weY, leftW - 40, 76, 12)
  ctx.fillStyle = 'rgba(255,255,255,0.035)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.lineWidth = 1
  ctx.stroke()
  if (weImg) ctx.drawImage(weImg, leftX + 32, weY + 10, 56, 56)
  ctx.fillStyle = '#8b95a5'
  ctx.font = `italic 700 13px ${DISPLAY}`
  ctx.fillText('W-ENGINE', leftX + 100, weY + 24)
  ctx.fillStyle = '#ffffff'
  ctx.font = `800 18px ${BODY}`
  ctx.fillText(fitText(ctx, wengine ? wengine.name : 'Sem W-Engine', leftW - 140), leftX + 100, weY + 46)
  ctx.fillStyle = LIME
  ctx.font = `700 13px ${BODY}`
  ctx.fillText(wengine ? `${wengine.rarity}-Rank · R${ev.progress?.wenginePhase ?? 1} · Nv. 60` : '—', leftX + 100, weY + 65)

  // Sets ativos, um por linha, com o ícone do set
  const setCounts = new Map<string, number>()
  for (const d of ev.discs) setCounts.set(d.setKey, (setCounts.get(d.setKey) ?? 0) + 1)
  const activeSets = [...setCounts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1])
  const setsY = weY + 96
  ctx.fillStyle = '#8b95a5'
  ctx.font = `italic 700 13px ${DISPLAY}`
  ctx.fillText('CONJUNTOS ATIVOS', leftX + 24, setsY)
  if (!activeSets.length) {
    ctx.fillStyle = '#e6ecf5'
    ctx.font = `700 15px ${BODY}`
    ctx.fillText('Nenhum conjunto ativo', leftX + 24, setsY + 24)
  }
  activeSets.slice(0, 2).forEach(([k, n], idx) => {
    const y = setsY + 12 + idx * 30
    const img = setImgMap.get(k)
    if (img) ctx.drawImage(img, leftX + 22, y, 24, 24)
    ctx.save()
    ctx.translate(leftX + 54, y + 3)
    ctx.transform(1, 0, -0.18, 1, 0, 0)
    ctx.fillStyle = n >= 4 ? LIME : 'rgba(255,255,255,0.14)'
    ctx.fillRect(2, 0, 30, 18)
    ctx.restore()
    ctx.fillStyle = n >= 4 ? '#111316' : '#e6ecf5'
    ctx.font = `italic 900 14px ${DISPLAY}`
    ctx.fillText(`${n >= 4 ? 4 : 2}P`, leftX + 60, y + 17)
    ctx.fillStyle = '#e6ecf5'
    ctx.font = `700 15px ${BODY}`
    ctx.fillText(fitText(ctx, SET_BY_KEY[k]?.name ?? k, leftW - 120), leftX + 96, y + 18)
  })

  // Painel superior direito — Stats (Ficha vs Combate)
  const rightX = leftX + leftW + 24
  const rightW = W - rightX - 32
  const statsH = 266
  roundRect(ctx, rightX, leftY, rightW, statsH, 16)
  ctx.fillStyle = 'rgba(20, 23, 28, 0.94)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.1)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.fillStyle = '#ffffff'
  ctx.font = `italic 900 24px ${DISPLAY}`
  ctx.fillText('STATS DA BUILD', rightX + 22, leftY + 36)
  ctx.fillStyle = '#8b95a5'
  ctx.font = `600 12px ${BODY}`
  ctx.textAlign = 'right'
  ctx.fillText('Ficha (fora de combate)  ·  Combate (↑ com buffs)', rightX + rightW - 22, leftY + 33)
  ctx.textAlign = 'left'

  const f = ev.detail.finals
  const i = ev.initial
  const full = ev.detail.full
  const attrKey = attrDmgKey(agent.attribute)
  const combatDmg = full[IDX.dmg_] + full[IDX[attrKey]]
  let sheetDmg = 0
  for (const d of ev.discs) {
    if (d.mainStatKey === attrKey) sheetDmg += mainStatValue(d.rarity, d.mainStatKey, d.level)
  }
  for (const [k, n] of setCounts) {
    if (n >= 2 && SET_BY_KEY[k]?.two?.[attrKey]) sheetDmg += SET_BY_KEY[k].two[attrKey]!
  }

  const statRows: [string, string, string, boolean][] = [
    ['ATK', fmtInt(i.atk), fmtInt(f[F.atk]), f[F.atk] > i.atk + 1],
    ['HP', fmtInt(i.hp), fmtInt(f[F.hp]), f[F.hp] > i.hp + 1],
    ['DEF', fmtInt(i.def), fmtInt(f[F.def]), f[F.def] > i.def + 1],
    ['Taxa Crít.', fmtPct(i.crit_), fmtPct(f[F.crit_]), f[F.crit_] > i.crit_ + 1e-4],
    ['Dano Crít.', fmtPct(i.crit_dmg_), fmtPct(f[F.crit_dmg_]), f[F.crit_dmg_] > i.crit_dmg_ + 1e-4],
    [`Dano ${ATTRIBUTE_LABELS[agent.attribute]}`, fmtPct(sheetDmg), fmtPct(combatDmg), combatDmg > sheetDmg + 1e-4],
    ['PEN Ratio', fmtPct(i.pen_), fmtPct(f[F.pen_]), f[F.pen_] > i.pen_ + 1e-4],
    ['PEN', fmtInt(i.pen), fmtInt(f[F.pen]), f[F.pen] > i.pen + 1],
    ['Impacto', fmtInt(i.impact), fmtInt(f[F.impact]), f[F.impact] > i.impact + 1],
    ['Prof. Anomalia', fmtInt(i.anomProf), fmtInt(f[F.anomProf]), f[F.anomProf] > i.anomProf + 1],
    ['Maestria Anom.', fmtInt(i.anomMas), fmtInt(f[F.anomMas]), f[F.anomMas] > i.anomMas + 1],
    ['Regen. Energia', fmtOne(i.enerRegen), fmtOne(f[F.enerRegen]), f[F.enerRegen] > i.enerRegen + 0.01],
  ]

  const colW = (rightW - 60) / 2
  statRows.forEach(([label, sheetVal, combVal, raised], idx) => {
    const col = idx < 6 ? 0 : 1
    const row = idx % 6
    const x = rightX + 22 + col * (colW + 16)
    const y = leftY + 70 + row * 32
    if (row % 2 === 0) {
      roundRect(ctx, x - 6, y - 19, colW + 12, 28, 6)
      ctx.fillStyle = 'rgba(255,255,255,0.03)'
      ctx.fill()
    }
    ctx.fillStyle = '#aeb8c7'
    ctx.font = `600 14px ${BODY}`
    ctx.fillText(label, x + 4, y)
    ctx.textAlign = 'right'
    ctx.fillStyle = '#d8e0eb'
    ctx.font = `600 14px ${BODY}`
    ctx.fillText(sheetVal, x + colW - 108, y)
    ctx.fillStyle = raised ? LIME : '#ffffff'
    ctx.font = `italic 800 17px ${DISPLAY}`
    ctx.fillText(raised ? `↑ ${combVal}` : combVal, x + colW - 4, y)
    ctx.textAlign = 'left'
  })

  // Grade 3×2 — Drive Discs (Slots 1 a 6)
  const discsY = leftY + statsH + 20
  const discGap = 14
  const discW = (rightW - discGap * 2) / 3
  const discH = (leftH - statsH - 20 - discGap) / 2
  const discBySlot = new Map(ev.discs.map((d) => [d.slotKey, d]))
  const scoreBySlot = new Map(ev.score.discs.map((ds) => [ds.disc.slotKey, ds]))

  DISC_SLOTS.forEach((slot, idx) => {
    const col = idx % 3
    const row = Math.floor(idx / 3)
    const x = rightX + col * (discW + discGap)
    const y = discsY + row * (discH + discGap)
    const d = discBySlot.get(slot)
    const ds = scoreBySlot.get(slot)

    roundRect(ctx, x, y, discW, discH, 14)
    ctx.fillStyle = 'rgba(20, 23, 28, 0.94)'
    ctx.fill()
    ctx.strokeStyle = d ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'
    ctx.lineWidth = 1.2
    ctx.stroke()
    // filete no topo do disco na cor da nota dele
    if (d && ds) {
      ctx.save()
      roundRect(ctx, x, y, discW, discH, 14)
      ctx.clip()
      ctx.fillStyle = gradeColor(ds.grade)
      ctx.fillRect(x, y, discW, 3)
      ctx.restore()
    }

    if (!d) {
      ctx.fillStyle = '#626c7a'
      ctx.font = `700 15px ${BODY}`
      ctx.fillText(`Slot ${slot} · Vazio`, x + 16, y + 36)
      return
    }

    const sImg = setImgMap.get(d.setKey)
    if (sImg) ctx.drawImage(sImg, x + 14, y + 14, 34, 34)

    const badgeW = ds ? gradeBadge(ctx, ds.grade, x + discW - 14, y + 14) : 0
    ctx.fillStyle = '#ffffff'
    ctx.font = `800 14px ${BODY}`
    ctx.fillText(fitText(ctx, SET_BY_KEY[d.setKey]?.name ?? d.setKey, discW - 56 - badgeW - 22), x + 56, y + 29)
    ctx.fillStyle = '#8b95a5'
    ctx.font = `600 12px ${BODY}`
    ctx.fillText(`Slot ${d.slotKey} · ${d.rarity} +${d.level}`, x + 56, y + 46)

    // Main stat
    roundRect(ctx, x + 14, y + 58, discW - 28, 30, 8)
    ctx.fillStyle = 'rgba(255,255,255,0.055)'
    ctx.fill()
    ctx.fillStyle = '#e8eef7'
    ctx.font = `700 13px ${BODY}`
    ctx.fillText(MAIN_LABELS[d.mainStatKey], x + 22, y + 78)
    ctx.textAlign = 'right'
    ctx.fillStyle = LIME
    ctx.font = `italic 900 18px ${DISPLAY}`
    ctx.fillText(fmtSubVal(d.mainStatKey, mainStatValue(d.rarity, d.mainStatKey, d.level)), x + discW - 22, y + 79)
    ctx.textAlign = 'left'

    // Substats
    d.substats.forEach((sub, si) => {
      const sy = y + 112 + si * 23
      const w = ev.score?.weights[sub.key] ?? 0
      const strong = w >= 0.45
      const med = w > 0.05 && !strong
      ctx.fillStyle = strong ? LIME : med ? '#d7e0ed' : '#6f7987'
      ctx.font = strong ? `700 13px ${BODY}` : `500 13px ${BODY}`
      const ups = sub.upgrades > 1 ? ` (+${sub.upgrades - 1})` : ''
      ctx.fillText(`${SUB_LABELS[sub.key]}${ups}`, x + 16, sy)
      ctx.textAlign = 'right'
      ctx.fillText(fmtSubVal(sub.key, subStatValue(d.rarity, sub.key, sub.upgrades)), x + discW - 16, sy)
      ctx.textAlign = 'left'
    })

    // Nota da peça, na mesma escala da nota da build (100% = peça de referência), com barra até 200% e marca nos 100%
    if (ds) {
      const ry = y + discH - 18
      ctx.fillStyle = '#8b95a5'
      ctx.font = `italic 700 12px ${DISPLAY}`
      const label = 'NOTA DA PEÇA'
      ctx.fillText(label, x + 16, ry + 4)
      const labelW = ctx.measureText(label).width
      ctx.font = `italic 900 15px ${DISPLAY}`
      const val = fmtPct(ds.normalized)
      const valW = ctx.measureText(val).width
      ctx.textAlign = 'right'
      ctx.fillStyle = gradeColor(ds.grade)
      ctx.fillText(val, x + discW - 16, ry + 5)
      ctx.textAlign = 'left'
      const bx = x + 16 + labelW + 12
      const bw = discW - 32 - labelW - valW - 24
      if (bw > 30) {
        bar(ctx, bx, ry - 2, bw, 5, ds.normalized / 2, gradeColor(ds.grade))
        ctx.fillStyle = 'rgba(255,255,255,0.45)'
        ctx.fillRect(bx + bw / 2 - 0.75, ry - 4, 1.5, 9)
      }
    }
  })

  // Rodapé: marca do Helper, endereço do site e data
  helperMark(ctx, 32, H - 33, 18)
  ctx.fillStyle = '#c4cad6'
  ctx.font = `italic 800 15px ${DISPLAY}`
  ctx.fillText('HELPER · ZZZ OPTIMIZER', 56, H - 18)
  ctx.fillStyle = '#6f7987'
  ctx.font = `600 12px ${BODY}`
  const host = typeof location !== 'undefined' && location.host ? location.host : ''
  const date = new Date().toLocaleDateString('pt-BR')
  ctx.fillText(`${host ? `${host} · ` : ''}gerado em ${date}`, 238, H - 19)

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('Falha ao gerar PNG.'))
    }, 'image/png')
  })
}

export async function downloadBuildCardPng(ev: Evaluation): Promise<void> {
  const blob = await renderBuildCardPng(ev)
  const agent = AGENT_BY_KEY[ev.agentKey]
  const grade = (ev.composite?.grade ?? ev.score?.grade ?? 'build').replace('+', 'p')
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `zzz-build-${(agent?.key ?? ev.agentKey).toLowerCase()}-${grade.toLowerCase()}.png`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
