import { useState } from 'react'
import { agentIcon, discSetImage, wengineImage } from '../games/zzz/assets'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from '../games/zzz/data'
import { type Grade, gradeClass } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import { SET_COLOR } from './format'

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function Art({ src, label, size, className, fallbackColor }: { src: string | null; label: string; size: number; className: string; fallbackColor?: string }) {
  const [failed, setFailed] = useState(false)
  const style = { width: size, height: size, ['--fb' as string]: fallbackColor }
  if (!src || failed) {
    return (
      <span className={`${className} art-fallback`} style={style} role="img" aria-label={label}>
        {initials(label)}
      </span>
    )
  }
  return (
    <img className={className} src={src} alt={label} width={size} height={size} loading="lazy" decoding="async" style={style} onError={() => setFailed(true)} />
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
