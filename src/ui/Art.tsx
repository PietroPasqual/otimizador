import { useState } from 'react'
import { agentIcon, discSetImage, elementIcon, rankIcon, specialtyIcon, statIcon, wengineImage } from '../games/zzz/assets'
import { AGENT_BY_KEY, ATTRIBUTE_LABELS, SPECIALTY_LABELS, WENGINE_BY_KEY } from '../games/zzz/data'
import { type Grade, gradeClass } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import type { AgentData, Attribute, Specialty } from '../games/zzz/types'
import { ATTRIBUTE_COLOR, SET_COLOR } from './format'

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function Art({ src, label, size, className, fallbackColor }: { src: string | null; label: string; size: number; className: string; fallbackColor?: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = !src || failedSrc === src
  const style = { width: size, height: size, ['--fb' as string]: fallbackColor }
  if (failed) {
    return (
      <span className={`${className} art-fallback`} style={style} role="img" aria-label={label}>
        {initials(label)}
      </span>
    )
  }
  return (
    <img className={className} src={src} alt={label} width={size} height={size} loading="lazy" decoding="async" style={style} onError={() => setFailedSrc(src)} />
  )
}

export function AgentIcon({ agentKey, size = 40, decorative }: { agentKey: string; size?: number; decorative?: boolean }) {
  const name = AGENT_BY_KEY[agentKey]?.name ?? agentKey
  return <Art src={agentIcon(agentKey)} label={decorative ? '' : name} size={size} className="art art-agent" />
}

export function WengineIcon({ wengineKey, size = 40 }: { wengineKey: string; size?: number }) {
  return <Art src={wengineImage(wengineKey)} label={WENGINE_BY_KEY[wengineKey]?.name ?? wengineKey} size={size} className="art art-wengine" />
}

export function SetIcon({ setKey, size = 28, decorative }: { setKey: string; size?: number; decorative?: boolean }) {
  const name = SET_BY_KEY[setKey]?.name ?? setKey
  return <Art src={discSetImage(setKey)} label={decorative ? '' : name} size={size} className="art art-set" fallbackColor={SET_COLOR[setKey]} />
}

export function GradeBadge({ grade, size = 'm' }: { grade: Grade; size?: 's' | 'm' | 'l' }) {
  return (
    <span className={`grade grade-${size} g-${gradeClass(grade)}${grade.length > 5 ? ' xlong' : grade.length > 3 ? ' long' : ''}`} aria-label={`Nota ${grade}`}>
      {grade}
    </span>
  )
}

/** Ícone do atributo (Fogo, Gelo...). Sem `title`, é decorativo. */
export function ElementIcon({ attr, size = 18, title }: { attr: string; size?: number; title?: boolean }) {
  const src = elementIcon(attr)
  const label = ATTRIBUTE_LABELS[attr as Attribute] ?? attr
  if (!src) return <span className="attr-dot" style={{ background: ATTRIBUTE_COLOR[attr] }} aria-hidden />
  return <img className="ico ico-element" src={src} alt={title ? label : ''} title={title ? label : undefined} width={size} height={size} decoding="async" />
}

/** Ícone da especialidade (Ataque, Anomalia...). */
export function SpecialtyIcon({ spec, size = 18, title }: { spec: string; size?: number; title?: boolean }) {
  const src = specialtyIcon(spec)
  if (!src) return null
  const label = SPECIALTY_LABELS[spec as Specialty] ?? spec
  return <img className="ico ico-spec" src={src} alt={title ? label : ''} title={title ? label : undefined} width={size} height={size} decoding="async" />
}

/** Selo de rank (S, A, B) com a arte do jogo. */
export function RankIcon({ rank, size = 22 }: { rank: string; size?: number }) {
  const src = rankIcon(rank)
  if (!src) return null
  return <img className="ico ico-rank" src={src} alt={`${rank}-rank`} title={`${rank}-rank`} width={size} height={size} decoding="async" />
}

/** Ícone monocromático de stat (ATK, Taxa Crít....), na cor do texto; bônus de dano de atributo usam o ícone colorido do atributo. */
export function StatIcon({ stat, size = 14 }: { stat: string; size?: number }) {
  const ic = statIcon(stat)
  if (!ic) return <span className="ico ico-stat ico-stat-empty" style={{ width: size, height: size }} aria-hidden />
  if (ic.element) return <img className="ico ico-stat-el" src={ic.src} alt="" width={size} height={size} decoding="async" />
  return <span className="ico ico-stat" style={{ width: size, height: size, ['--ico' as string]: `url("${ic.src}")` }} aria-hidden />
}

/** Rank, atributo e especialidade do agente, como as etiquetas da tela de agentes do jogo. */
export function AgentTags({ agent, size = 20 }: { agent: AgentData; size?: number }) {
  return (
    <span className="agent-tags">
      <RankIcon rank={agent.rarity} size={size + 4} />
      <span className="agent-tag" style={{ ['--el' as string]: ATTRIBUTE_COLOR[agent.attribute] }}>
        <ElementIcon attr={agent.attribute} size={size} />
        {ATTRIBUTE_LABELS[agent.attribute]}
      </span>
      <span className="agent-tag">
        <SpecialtyIcon spec={agent.specialty} size={size} />
        {SPECIALTY_LABELS[agent.specialty]}
      </span>
    </span>
  )
}
