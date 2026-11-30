import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { profile } from './data/profile'
import { createJourney } from './hooks/journey'
import { sound } from './hooks/sound'
import { useKonami, usePrefersReducedMotion } from './hooks/useKonami'
import { ClassicView } from './ui/ClassicView'
import { DialogBox } from './ui/DialogBox'
import { Hud } from './ui/Hud'
import { IntroScreen } from './ui/IntroScreen'
import { buildLayout } from './world/layout'
import { World } from './world/World'

const EMOTES = ['Hi there! 👋', 'Keep scrolling ▶', 'Hire me? 😄', 'I ❤ building stuff', 'Psst… ↑↑↓↓←→←→BA', 'Nice cursor!']

function useViewport() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    let t = 0
    const on = () => {
      clearTimeout(t)
      t = window.setTimeout(() => setSize({ w: window.innerWidth, h: window.innerHeight }), 120)
    }
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return size
}

export default function App() {
  const reduced = usePrefersReducedMotion()
  const [classic, setClassic] = useState(() => new URLSearchParams(location.search).has('classic'))
  const [started, setStarted] = useState(false)
  const { w: vw, h: vh } = useViewport()
  const layout = useMemo(() => buildLayout(profile, vw), [vw])
  const journey = useMemo(() => createJourney(), [])

  const [activeId, setActiveId] = useState<string | null>(null)
  const [chapter, setChapter] = useState(0)
  const [collected, setCollected] = useState(0)
  const [soundOn, setSoundOn] = useState(false)
  const [rainbow, setRainbow] = useState(false)
  const [emote, setEmote] = useState<string | null>(null)
  const [banner, setBanner] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const activeRef = useRef<string | null>(null)
  const chapterRef = useRef(0)
  const bestChapter = useRef(0)
  const collectedRef = useRef(0)

  /* ── run the camera loop while the journey view is shown ── */
  useEffect(() => {
    if (classic) return
    journey.setReduced(reduced)
    journey.setMax(layout.cameraMax)
    journey.start()
    return () => journey.stop()
  }, [classic, journey, layout, reduced])

  /* ── derive which stop / chapter we are at ── */
  useEffect(() => {
    if (classic) return
    const skills = layout.stops.filter((s) => s.kind === 'skill')
    return journey.subscribe(({ camera }) => {
      const x = camera + layout.charOffset
      let best: string | null = null
      let bd = Infinity
      for (const s of layout.stops) {
        if (s.kind === 'skill') continue
        const d = Math.abs(x - s.x)
        const range = s.kind === 'portal' ? 420 : 300
        if (d < range && d < bd) {
          bd = d
          best = s.id
        }
      }
      if (best !== activeRef.current) {
        activeRef.current = best
        setActiveId(best)
        if (best) sound.open()
      }

      let ch = 0
      layout.chapters.forEach((c) => {
        if (x >= c.x - 320) ch = c.id
      })
      if (ch !== chapterRef.current) {
        chapterRef.current = ch
        setChapter(ch)
        if (ch > bestChapter.current) {
          bestChapter.current = ch
          setBanner(`LEVEL ${ch + 1}: ${layout.chapters[ch].name.toUpperCase()}`)
          sound.level()
        }
      }

      let got = collectedRef.current
      while (got < skills.length && skills[got].x <= x + 10) got++
      if (got !== collectedRef.current) {
        collectedRef.current = got
        setCollected(got)
        sound.coin()
      }
    })
  }, [classic, journey, layout])

  /* banner auto-hide */
  useEffect(() => {
    if (!banner) return
    const t = setTimeout(() => setBanner(null), 1800)
    return () => clearTimeout(t)
  }, [banner])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])
  useEffect(() => {
    if (!emote) return
    const t = setTimeout(() => setEmote(null), 2200)
    return () => clearTimeout(t)
  }, [emote])

  /* lock scroll until START */
  useEffect(() => {
    document.documentElement.style.overflow = !classic && !started ? 'hidden' : ''
  }, [started, classic])

  /* ── controls: keys, horizontal wheel, horizontal swipe ── */
  useEffect(() => {
    if (classic || !started) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input,textarea')) return
      const step = 110
      if (['ArrowRight', 'ArrowDown', 'd', 'D'].includes(e.key)) {
        e.preventDefault()
        window.scrollBy(0, step)
      } else if (['ArrowLeft', 'ArrowUp', 'a', 'A'].includes(e.key)) {
        e.preventDefault()
        window.scrollBy(0, -step)
      } else if (/^[1-9]$/.test(e.key)) {
        jump(Number(e.key) - 1)
      }
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) window.scrollBy(0, e.deltaX)
    }
    let tx = 0
    let ty = 0
    const onTouchStart = (e: TouchEvent) => {
      tx = e.touches[0].clientX
      ty = e.touches[0].clientY
    }
    const onTouchMove = (e: TouchEvent) => {
      const dx = e.touches[0].clientX - tx
      const dy = e.touches[0].clientY - ty
      if (Math.abs(dx) > Math.abs(dy)) window.scrollBy(0, -dx * 1.4)
      tx = e.touches[0].clientX
      ty = e.touches[0].clientY
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classic, started, layout])

  const jump = (id: number) => {
    const c = layout.chapters[id]
    if (!c) return
    const top = Math.max(0, Math.min(layout.cameraMax, c.x - layout.charOffset - (id === 0 ? 0 : 120)))
    window.scrollTo({ top: id === 0 ? 0 : top, behavior: reduced ? 'auto' : 'smooth' })
  }

  const start = useCallback(() => {
    setStarted((s) => {
      if (!s) window.scrollTo(0, 0)
      return true
    })
  }, [])

  const toggleClassic = (on: boolean) => {
    setClassic(on)
    window.scrollTo(0, 0)
    const url = new URL(location.href)
    if (on) url.searchParams.set('classic', '')
    else url.searchParams.delete('classic')
    history.replaceState(null, '', url)
  }

  useKonami(
    useCallback(() => {
      setRainbow((r) => !r)
      setToast('CHEAT CODE ACTIVATED: RAINBOW MODE 🌈')
      sound.level()
    }, []),
  )

  if (classic) return <ClassicView profile={profile} onPlay={() => toggleClassic(false)} />

  const activeStop = layout.stops.find((s) => s.id === activeId) ?? null
  const scale = Math.min(1.15, Math.max(0.55, vh / 850))

  return (
    <div
      className={`journey ${rainbow ? 'rainbow' : ''}`}
      style={{ height: layout.cameraMax + vh, '--s': scale } as CSSProperties}
    >
      <World
        layout={layout}
        profile={profile}
        journey={journey}
        activeId={activeId}
        collected={collected}
        emote={emote}
        vw={vw}
        onHeroClick={() => setEmote(EMOTES[Math.floor(Math.random() * EMOTES.length)])}
      />

      {started && (
        <>
          <Hud
            name={profile.name}
            layout={layout}
            journey={journey}
            chapter={chapter}
            collected={collected}
            totalSkills={profile.skills.length}
            soundOn={soundOn}
            onSound={() => {
              sound.set(!soundOn)
              setSoundOn(!soundOn)
              if (!soundOn) setTimeout(() => sound.coin(), 30)
            }}
            onClassic={() => toggleClassic(true)}
            onJump={jump}
          />
          <DialogBox stop={activeStop} profile={profile} reduced={reduced} onReplay={() => jump(0)} />
        </>
      )}

      <AnimatePresence>
        {banner && started && (
          <motion.div
            key={banner}
            className="level-banner"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          >
            {banner}
          </motion.div>
        )}
        {toast && (
          <motion.div key="toast" className="toast pixel-box" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!started && <IntroScreen key="intro" name={profile.name} tagline={profile.tagline} onStart={start} onClassic={() => toggleClassic(true)} />}
      </AnimatePresence>
    </div>
  )
}
