import { memo, useEffect, useMemo, useRef, type RefObject } from 'react'
import type { Profile } from '../data/profile'
import type { Journey } from '../hooks/journey'
import { Character } from './Character'
import { rng, type Layout } from './layout'
import { Bush, Forge, Gem, House, Lamp, Portal, Signpost, Tower, Tree, Trophy } from './Props'

/* ── sky: the day passes as you walk (dawn → noon → sunset → night) ── */
type RGB = [number, number, number]
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB
const SKY: { at: number; top: RGB; bottom: RGB; tint: RGB; tintA: number }[] = [
  { at: 0, top: hex('#2a1b5e'), bottom: hex('#ff9a7a'), tint: hex('#ff9a7a'), tintA: 0.18 },
  { at: 0.22, top: hex('#3d7ee0'), bottom: hex('#a8dcff'), tint: hex('#ffffff'), tintA: 0 },
  { at: 0.55, top: hex('#2f8ff0'), bottom: hex('#c9f1ff'), tint: hex('#ffffff'), tintA: 0 },
  { at: 0.76, top: hex('#4a2a6b'), bottom: hex('#ff8a5c'), tint: hex('#ff7a45'), tintA: 0.22 },
  { at: 0.9, top: hex('#0b0b2b'), bottom: hex('#3b2463'), tint: hex('#2c2a7a'), tintA: 0.42 },
  { at: 1, top: hex('#070720'), bottom: hex('#2a1b4f'), tint: hex('#25226b'), tintA: 0.45 },
]
const mix = (a: RGB, b: RGB, t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`
function sampleSky(p: number) {
  let i = 0
  while (i < SKY.length - 2 && p > SKY[i + 1].at) i++
  const a = SKY[i]
  const b = SKY[i + 1]
  const t = Math.min(1, Math.max(0, (p - a.at) / (b.at - a.at)))
  return {
    top: mix(a.top, b.top, t),
    bottom: mix(a.bottom, b.bottom, t),
    tint: mix(a.tint, b.tint, t),
    tintA: a.tintA + (b.tintA - a.tintA) * t,
  }
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

function ridgePath(width: number, height: number, seed: number, step: number, lo: number, hi: number, curvy: boolean) {
  const r = rng(seed)
  const pts: [number, number][] = []
  for (let x = -step; x <= width + step; x += step) {
    const peak = pts.length % 2 === 0
    const h = curvy ? lo + r() * (hi - lo) : peak ? hi * (0.6 + r() * 0.4) : lo + r() * (hi - lo) * 0.4
    pts.push([x, height - h])
  }
  let d = `M${pts[0][0]} ${height} L${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    if (curvy) {
      const [px, py] = pts[i - 1]
      const [x, y] = pts[i]
      d += ` Q${px} ${py} ${(px + x) / 2} ${(py + y) / 2}`
    } else d += ` L${pts[i][0]} ${pts[i][1]}`
  }
  return d + ` L${width + step} ${height} Z`
}

interface Props {
  layout: Layout
  profile: Profile
  journey: Journey
  activeId: string | null
  collected: number
  emote: string | null
  onHeroClick: () => void
  vw: number
}

export function World({ layout, profile, journey, activeId, collected, emote, onHeroClick, vw }: Props) {
  const stage = useRef<HTMLDivElement>(null)
  const sun = useRef<HTMLDivElement>(null)
  const stars = useRef<HTMLDivElement>(null)
  const moon = useRef<HTMLDivElement>(null)
  const clouds = useRef<HTMLDivElement>(null)
  const far = useRef<HTMLDivElement>(null)
  const hills = useRef<HTMLDivElement>(null)
  const plane = useRef<HTMLDivElement>(null)
  const tint = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLDivElement>(null)
  const hint = useRef<HTMLDivElement>(null)

  useEffect(
    () =>
      journey.subscribe(({ camera, velocity, progress }) => {
        const t = (el: HTMLElement | null, f: number) => {
          if (el) el.style.transform = `translate3d(${(-camera * f).toFixed(1)}px,0,0)`
        }
        t(clouds.current, 0.1)
        t(far.current, 0.22)
        t(hills.current, 0.5)
        t(plane.current, 1)

        const s = sampleSky(progress)
        const st = stage.current
        if (st) {
          st.style.setProperty('--sky-top', s.top)
          st.style.setProperty('--sky-bottom', s.bottom)
          st.style.setProperty('--window', progress > 0.74 ? '#ffd166' : '#a8e0ff')
        }
        if (tint.current) {
          tint.current.style.background = s.tint
          tint.current.style.opacity = String(s.tintA)
        }
        const night = smooth(0.78, 0.92, progress)
        if (stars.current) stars.current.style.opacity = String(night)
        if (moon.current) moon.current.style.opacity = String(night)
        if (sun.current) {
          const sp = Math.min(progress / 0.88, 1)
          const x = 6 + sp * 80
          const y = 62 - Math.sin(Math.PI * sp) * 52
          sun.current.style.transform = `translate(${x}vw, ${y}vh)`
          sun.current.style.opacity = String(1 - night)
        }
        const h = hero.current
        if (h) {
          const moving = Math.abs(velocity) > 0.35
          h.classList.toggle('walking', moving)
          if (velocity < -0.35) h.classList.add('left')
          else if (velocity > 0.35) h.classList.remove('left')
        }
        if (hint.current) hint.current.style.opacity = camera > 60 ? '0' : '1'
      }),
    [journey],
  )

  return (
    <div className="stage" ref={stage}>
      <div className="sky" />
      <Stars ref_={stars} />
      <div className="moon" ref={moon} />
      <div className="sun" ref={sun} />
      <div className="layer clouds" ref={clouds}>
        <Clouds width={layout.cameraMax * 0.1 + vw} />
      </div>
      <div className="layer far" ref={far}>
        <Ridge width={layout.cameraMax * 0.22 + vw} seed={7} cls="ridge-far" step={190} lo={120} hi={340} curvy={false} />
      </div>
      <div className="layer hills" ref={hills}>
        <Ridge width={layout.cameraMax * 0.5 + vw} seed={42} cls="ridge-hills" step={320} lo={60} hi={170} curvy />
      </div>
      <div className="layer plane" ref={plane} style={{ width: layout.worldWidth }}>
        <Ground width={layout.worldWidth} layout={layout} />
        <Stops layout={layout} profile={profile} activeId={activeId} collected={collected} />
      </div>
      <div className="tint" ref={tint} />
      <div className="hero-anchor" style={{ left: layout.charOffset }}>
        <div className="start-hint pixel-box" ref={hint}>
          SCROLL TO WALK <span className="blink">▶</span>
        </div>
        <Character ref={hero} emote={emote} onClick={onHeroClick} />
      </div>
    </div>
  )
}

/* ── static, memoised scenery ── */

const Stars = memo(function Stars({ ref_ }: { ref_: RefObject<HTMLDivElement | null> }) {
  const list = useMemo(() => {
    const r = rng(3)
    return Array.from({ length: 90 }, () => ({ x: r() * 100, y: r() * 62, s: r() > 0.85 ? 3 : 2, d: r() * 3 }))
  }, [])
  return (
    <div className="stars" ref={ref_}>
      {list.map((s, i) => (
        <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
      ))}
    </div>
  )
})

const Clouds = memo(function Clouds({ width }: { width: number }) {
  const list = useMemo(() => {
    const r = rng(11)
    const out: { x: number; y: number; s: number }[] = []
    for (let x = 40; x < width; x += 260 + r() * 380) out.push({ x, y: 6 + r() * 30, s: 0.6 + r() * 0.9 })
    return out
  }, [width])
  return (
    <>
      {list.map((c, i) => (
        <div key={i} className="cloud" style={{ left: c.x, top: `${c.y}%`, transform: `scale(${c.s})` }} />
      ))}
    </>
  )
})

const Ridge = memo(function Ridge(p: { width: number; seed: number; cls: string; step: number; lo: number; hi: number; curvy: boolean }) {
  const H = 400
  const d = useMemo(() => ridgePath(p.width, H, p.seed, p.step, p.lo, p.hi, p.curvy), [p.width, p.seed, p.step, p.lo, p.hi, p.curvy])
  const d2 = useMemo(
    () => ridgePath(p.width, H, p.seed + 5, p.step * 0.7, p.lo * 0.6, p.hi * 0.7, p.curvy),
    [p.width, p.seed, p.step, p.lo, p.hi, p.curvy],
  )
  return (
    <svg className={`ridge ${p.cls}`} width={p.width} viewBox={`0 0 ${p.width} ${H}`} preserveAspectRatio="none" aria-hidden>
      <path d={d} className="ridge-back" />
      <path d={d2} className="ridge-front" />
    </svg>
  )
})

const Ground = memo(function Ground({ width, layout }: { width: number; layout: Layout }) {
  const decor = useMemo(() => {
    const r = rng(99)
    const busy = layout.stops.filter((s) => s.kind !== 'skill').map((s) => s.x)
    const out: { x: number; type: 'tree' | 'bush' | 'lamp'; v: number; back: boolean }[] = []
    for (let x = 80; x < width; x += 140 + r() * 220) {
      const near = busy.some((b) => Math.abs(b - x) < 230)
      const back = r() > 0.4
      if (near && !back) continue
      const roll = r()
      out.push({ x, type: roll > 0.55 ? 'tree' : roll > 0.12 ? 'bush' : 'lamp', v: Math.floor(r() * 3), back: near || back })
    }
    return out
  }, [width, layout])
  const flowers = ['#ff6b9d', '#ffd166', '#ffffff', '#9b5de5']
  return (
    <>
      {decor.map((d, i) => (
        <div key={i} className={`decor-wrap ${d.back ? 'back' : ''}`} style={{ left: d.x }}>
          {d.type === 'tree' ? <Tree variant={d.v} /> : d.type === 'bush' ? <Bush flower={flowers[i % 4]} /> : <Lamp />}
        </div>
      ))}
      <div className="ground" style={{ width }}>
        <div className="path" />
      </div>
    </>
  )
})

const Stops = memo(function Stops({
  layout,
  profile,
  activeId,
  collected,
}: {
  layout: Layout
  profile: Profile
  activeId: string | null
  collected: number
}) {
  return (
    <>
      {layout.stops.map((s) => {
        const active = s.id === activeId
        let el = null
        switch (s.kind) {
          case 'origin':
            el = <House active={active} name={profile.name} />
            break
          case 'forge':
            el = <Forge active={active} />
            break
          case 'skill': {
            const sk = profile.skills[s.index]
            el = <Gem name={sk.name} group={sk.group} index={s.index} got={s.index < collected} />
            break
          }
          case 'project':
            el = <Tower project={profile.projects[s.index]} index={s.index} active={active} />
            break
          case 'milestone': {
            const m = profile.timeline[s.index]
            el = <Signpost year={m.year} kind={m.kind} active={active} />
            break
          }
          case 'trophy':
            el = <Trophy active={active} />
            break
          case 'portal':
            el = <Portal active={active} />
        }
        return (
          <div key={s.id} className={`stop stop-${s.kind}`} style={{ left: s.x }}>
            {el}
          </div>
        )
      })}
    </>
  )
})
