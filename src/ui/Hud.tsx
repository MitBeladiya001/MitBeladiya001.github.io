import { useEffect, useRef } from 'react'
import type { Journey } from '../hooks/journey'
import type { Layout } from '../world/layout'

interface Props {
  name: string
  layout: Layout
  journey: Journey
  chapter: number
  collected: number
  totalSkills: number
  soundOn: boolean
  onSound: () => void
  onClassic: () => void
  onJump: (chapter: number) => void
}

export function Hud(p: Props) {
  const bar = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLDivElement>(null)

  useEffect(
    () =>
      p.journey.subscribe(({ progress }) => {
        const pct = `${(progress * 100).toFixed(2)}%`
        if (bar.current) bar.current.style.width = pct
        if (marker.current) marker.current.style.left = pct
      }),
    [p.journey],
  )

  const ch = p.layout.chapters[p.chapter]
  const span = p.layout.cameraMax || 1

  return (
    <>
      <header className="hud">
        <div className="hud-left pixel-box">
          <div className="hud-name">{p.name.toUpperCase()}</div>
          <div className="hud-level">
            LV {p.chapter + 1}/{p.layout.chapters.length} · {ch?.name.toUpperCase()}
          </div>
        </div>
        <div className="hud-xp" aria-hidden>
          <span>XP</span>
          <div className="hud-xp-track">
            <div className="hud-xp-fill" ref={bar} />
          </div>
        </div>
        <div className="hud-right">
          <div className="hud-gems pixel-box" title="Skill gems collected">
            <span className="mini-gem" /> {p.collected}/{p.totalSkills}
          </div>
          <button className="hud-btn pixel-box" onClick={p.onSound} aria-label={p.soundOn ? 'Mute sound' : 'Enable sound'}>
            {p.soundOn ? '♪ ON' : '♪ OFF'}
          </button>
          <button className="hud-btn pixel-box" onClick={p.onClassic}>
            ☰ CLASSIC
          </button>
        </div>
      </header>

      <nav className="minimap pixel-box" aria-label="Jump to chapter">
        <div className="minimap-track">
          {p.layout.chapters.map((c) => {
            const left = Math.min(100, Math.max(0, ((c.x - p.layout.charOffset) / span) * 100))
            return (
              <button
                key={c.id}
                className={`minimap-flag ${c.id <= p.chapter ? 'done' : ''}`}
                style={{ left: `${left}%` }}
                onClick={() => p.onJump(c.id)}
                title={`${c.id + 1}. ${c.name}`}
                aria-label={`Jump to ${c.name}`}
              >
                <span className="minimap-tip">{c.name}</span>
              </button>
            )
          })}
          <div className="minimap-marker" ref={marker} />
        </div>
      </nav>
    </>
  )
}
