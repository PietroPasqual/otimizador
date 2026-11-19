import type { Evaluation } from '../app/evaluate'
import { agentAccent, agentPortrait, discSetImage, wengineImage } from '../games/zzz/assets'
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

/** Renderiza um cartão visual 16:9 (1440×820) da build do agente em Canvas 2D e retorna o Blob PNG. */
export async function renderBuildCardPng(ev: Evaluation): Promise<Blob> {
  const agent = AGENT_BY_KEY[ev.agentKey]
  if (!agent || !ev.detail || !ev.initial || !ev.score) {
    throw new Error('Build incompleta para exportar imagem.')
  }

  const W = 1440
  const H = 820
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponível no navegador.')

  const accent = agentAccent(ev.agentKey) || ATTRIBUTE_COLOR[agent.attribute] || '#c7f41f'
  const wengine = ev.wengineKey ? WENGINE_BY_KEY[ev.wengineKey] : null
  const prog = progressText(ev.progress)
  const overall = ev.composite?.overall ?? ev.score.normalized
  const grade = ev.composite?.grade ?? ev.score.grade

  // Carrega imagens em paralelo (com fallback silencioso)
  const uniqueSets = [...new Set(ev.discs.map((d) => d.setKey))]
  const [portraitImg, weImg, ...setImgs] = await Promise.all([
    loadImg(agentPortrait(ev.agentKey)),
    loadImg(wengine ? wengineImage(wengine.key) : null),
    ...uniqueSets.map((k) => loadImg(discSetImage(k))),
  ])
  const setImgMap = new Map<string, HTMLImageElement | null>()
  uniqueSets.forEach((k, idx) => setImgMap.set(k, setImgs[idx] ?? null))

  // Fundo escuro com gradiente sutil do elemento
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0d0f12')
  bg.addColorStop(0.55, '#12151a')
  bg.addColorStop(1, '#090b0e')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Glow radial do atributo atrás do retrato
  const glow = ctx.createRadialGradient(210, 260, 20, 210, 260, 340)
  glow.addColorStop(0, `${accent}44`)
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 560, 620)

  // Faixa de aviso ZZZ no topo
  ctx.save()
  ctx.fillStyle = '#c7f41f'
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

  // Painel esquerdo — Retrato + Nome + W-Engine + Nota
  const leftX = 32
  const leftY = 28
  const leftW = 420
  const leftH = 744
  roundRect(ctx, leftX, leftY, leftW, leftH, 16)
  ctx.fillStyle = 'rgba(20, 23, 28, 0.92)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.1)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Retrato clipado no topo do painel esquerdo
  ctx.save()
  roundRect(ctx, leftX + 1, leftY + 1, leftW - 2, 430, 15)
  ctx.clip()
  if (portraitImg) {
    const scale = Math.max(leftW / portraitImg.width, 430 / portraitImg.height)
    const dw = portraitImg.width * scale
    const dh = portraitImg.height * scale
    ctx.drawImage(portraitImg, leftX + (leftW - dw) / 2, leftY, dw, dh)
  } else {
    ctx.fillStyle = '#1a1e25'
    ctx.fillRect(leftX, leftY, leftW, 430)
    ctx.fillStyle = accent
    ctx.font = '900 120px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(agent.name.slice(0, 2).toUpperCase(), leftX + leftW / 2, leftY + 250)
    ctx.textAlign = 'left'
  }
  const fade = ctx.createLinearGradient(0, leftY + 220, 0, leftY + 432)
  fade.addColorStop(0, 'rgba(20,23,28,0)')
  fade.addColorStop(1, 'rgba(20,23,28,1)')
  ctx.fillStyle = fade
  ctx.fillRect(leftX, leftY + 220, leftW, 212)
  ctx.restore()

  // Tag de atributo e especialidade
  ctx.fillStyle = accent
  ctx.font = '800 14px system-ui, sans-serif'
  ctx.fillText(`${agent.rarity}-RANK · ${ATTRIBUTE_LABELS[agent.attribute].toUpperCase()} · ${SPECIALTY_LABELS[agent.specialty].toUpperCase()}`, leftX + 20, leftY + 372)

  // Nome do agente
  ctx.fillStyle = '#ffffff'
  ctx.font = '900 italic 42px system-ui, sans-serif'
  ctx.fillText(agent.name.toUpperCase(), leftX + 20, leftY + 416)

  // Pill de progresso
  roundRect(ctx, leftX + 20, leftY + 432, 236, 28, 14)
  ctx.fillStyle = '#c7f41f'
  ctx.fill()
  ctx.fillStyle = '#111316'
  ctx.font = '800 13px system-ui, sans-serif'
  ctx.fillText(prog.agent.toUpperCase(), leftX + 34, leftY + 451)

  // Caixa da Nota (Grade + %)
  roundRect(ctx, leftX + 20, leftY + 476, leftW - 40, 102, 12)
  ctx.fillStyle = 'rgba(11, 13, 16, 0.9)'
  ctx.fill()
  ctx.strokeStyle = `${gradeColor(grade)}88`
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.fillStyle = gradeColor(grade)
  ctx.font = '900 italic 46px system-ui, sans-serif'
  ctx.fillText(grade, leftX + 36, leftY + 534)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#ffffff'
  ctx.font = '800 32px system-ui, sans-serif'
  ctx.fillText(fmtPct(overall), leftX + leftW - 36, leftY + 522)
  ctx.fillStyle = ev.score.verified ? '#c7f41f' : '#9aa4b2'
  ctx.font = '600 13px system-ui, sans-serif'
  ctx.fillText(ev.score.verified ? 'Verificado via UID' : 'Discos não verificados', leftX + leftW - 36, leftY + 548)
  ctx.fillStyle = '#8b95a5'
  ctx.font = '600 12px system-ui, sans-serif'
  const mainMetric = ev.teamValue
    ? `Valor no time: ${fmtDmg(ev.teamValue.player)}`
    : `Dano do combo: ${fmtDmg(ev.detail.total)}`
  ctx.fillText(mainMetric, leftX + leftW - 36, leftY + 567)
  ctx.textAlign = 'left'

  // Caixa do W-Engine
  roundRect(ctx, leftX + 20, leftY + 594, leftW - 40, 82, 12)
  ctx.fillStyle = 'rgba(255,255,255,0.03)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.lineWidth = 1
  ctx.stroke()
  if (weImg) {
    ctx.drawImage(weImg, leftX + 32, leftY + 607, 56, 56)
  }
  ctx.fillStyle = '#8b95a5'
  ctx.font = '700 11px system-ui, sans-serif'
  ctx.fillText('W-ENGINE', leftX + 100, leftY + 622)
  ctx.fillStyle = '#ffffff'
  ctx.font = '800 18px system-ui, sans-serif'
  ctx.fillText(wengine ? wengine.name : 'Sem W-Engine', leftX + 100, leftY + 645)
  ctx.fillStyle = '#c7f41f'
  ctx.font = '700 13px system-ui, sans-serif'
  ctx.fillText(wengine ? `${wengine.rarity}-Rank · R${ev.progress?.wenginePhase ?? 1} · Nv. 60` : '—', leftX + 100, leftY + 665)

  // Sets ativos
  const setCounts = new Map<string, number>()
  for (const d of ev.discs) setCounts.set(d.setKey, (setCounts.get(d.setKey) ?? 0) + 1)
  const activeSets = [...setCounts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => `${n >= 4 ? 4 : 2}p ${SET_BY_KEY[k]?.name ?? k}`)
  ctx.fillStyle = '#8b95a5'
  ctx.font = '700 11px system-ui, sans-serif'
  ctx.fillText('CONJUNTOS ATIVOS', leftX + 24, leftY + 706)
  ctx.fillStyle = '#e6ecf5'
  ctx.font = '700 15px system-ui, sans-serif'
  ctx.fillText(activeSets.length ? activeSets.join(' · ') : 'Nenhum conjunto ativo', leftX + 24, leftY + 728)

  // Painel superior direito — Stats (Ficha vs Combate)
  const rightX = leftX + leftW + 24
  const rightW = W - rightX - 32
  const statsH = 266
  roundRect(ctx, rightX, leftY, rightW, statsH, 16)
  ctx.fillStyle = 'rgba(20, 23, 28, 0.92)'
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,0.1)'
  ctx.lineWidth = 1.5
  ctx.stroke()

  ctx.fillStyle = '#ffffff'
  ctx.font = '900 italic 20px system-ui, sans-serif'
  ctx.fillText('STATS DA BUILD', rightX + 22, leftY + 34)
  ctx.fillStyle = '#8b95a5'
  ctx.font = '600 12px system-ui, sans-serif'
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
    const y = leftY + 64 + row * 33
    if (row % 2 === 0) {
      roundRect(ctx, x - 6, y - 18, colW + 12, 28, 6)
      ctx.fillStyle = 'rgba(255,255,255,0.025)'
      ctx.fill()
    }
    ctx.fillStyle = '#aeb8c7'
    ctx.font = '600 14px system-ui, sans-serif'
    ctx.fillText(label, x + 4, y)

    ctx.textAlign = 'right'
    ctx.fillStyle = '#d8e0eb'
    ctx.font = '600 14px system-ui, sans-serif'
    ctx.fillText(sheetVal, x + colW - 108, y)

    ctx.fillStyle = raised ? '#c7f41f' : '#ffffff'
    ctx.font = '800 14px system-ui, sans-serif'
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
    ctx.fillStyle = 'rgba(20, 23, 28, 0.92)'
    ctx.fill()
    ctx.strokeStyle = d ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'
    ctx.lineWidth = 1.2
    ctx.stroke()

    if (!d) {
      ctx.fillStyle = '#626c7a'
      ctx.font = '700 15px system-ui, sans-serif'
      ctx.fillText(`Slot ${slot} · Vazio`, x + 16, y + 36)
      return
    }

    const sImg = setImgMap.get(d.setKey)
    if (sImg) ctx.drawImage(sImg, x + 14, y + 14, 34, 34)

    ctx.fillStyle = '#ffffff'
    ctx.font = '800 14px system-ui, sans-serif'
    const setName = SET_BY_KEY[d.setKey]?.name ?? d.setKey
    ctx.fillText(setName.length > 20 ? `${setName.slice(0, 19)}…` : setName, x + 56, y + 29)
    ctx.fillStyle = '#8b95a5'
    ctx.font = '600 12px system-ui, sans-serif'
    ctx.fillText(`Slot ${d.slotKey} · ${d.rarity} +${d.level}`, x + 56, y + 46)

    if (ds) {
      const dg = ds.grade
      roundRect(ctx, x + discW - 56, y + 14, 42, 24, 6)
      ctx.fillStyle = `${gradeColor(dg)}22`
      ctx.fill()
      ctx.strokeStyle = `${gradeColor(dg)}99`
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.fillStyle = gradeColor(dg)
      ctx.font = '900 12px system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(dg, x + discW - 35, y + 30)
      ctx.textAlign = 'left'
    }

    // Main stat bar
    roundRect(ctx, x + 14, y + 58, discW - 28, 30, 8)
    ctx.fillStyle = 'rgba(255,255,255,0.05)'
    ctx.fill()
    ctx.fillStyle = '#e8eef7'
    ctx.font = '700 13px system-ui, sans-serif'
    ctx.fillText(MAIN_LABELS[d.mainStatKey], x + 22, y + 78)
    ctx.textAlign = 'right'
    ctx.fillStyle = '#c7f41f'
    ctx.font = '800 14px system-ui, sans-serif'
    ctx.fillText(fmtSubVal(d.mainStatKey, mainStatValue(d.rarity, d.mainStatKey, d.level)), x + discW - 22, y + 78)
    ctx.textAlign = 'left'

    // Substats
    d.substats.forEach((sub, si) => {
      const sy = y + 114 + si * 25
      const w = ev.score?.weights[sub.key] ?? 0
      const strong = w >= 0.45
      const med = w > 0.05 && !strong
      ctx.fillStyle = strong ? '#c7f41f' : med ? '#d7e0ed' : '#7b8594'
      ctx.font = strong ? '700 13px system-ui, sans-serif' : '600 13px system-ui, sans-serif'
      const ups = sub.upgrades > 1 ? ` (+${sub.upgrades - 1})` : ''
      ctx.fillText(`${SUB_LABELS[sub.key]}${ups}`, x + 16, sy)
      ctx.textAlign = 'right'
      ctx.fillText(fmtSubVal(sub.key, subStatValue(d.rarity, sub.key, sub.upgrades)), x + discW - 16, sy)
      ctx.textAlign = 'left'
    })
  })

  // Rodapé discreto
  ctx.fillStyle = '#6f7987'
  ctx.font = '600 12px system-ui, sans-serif'
  ctx.fillText('Helper · ZZZ Optimizer — cartão gerado localmente no navegador', 32, H - 18)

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
