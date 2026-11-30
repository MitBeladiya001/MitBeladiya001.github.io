import { motion } from 'framer-motion'
import { useEffect, useMemo } from 'react'
import { rng } from '../world/layout'

interface Props {
  name: string
  tagline: string
  onStart: () => void
  onClassic: () => void
}

export function IntroScreen({ name, tagline, onStart, onClassic }: Props) {
  useEffect(() => {
    const start = (e: Event) => {
      if (e instanceof KeyboardEvent && !['Enter', ' ', 'ArrowRight', 'ArrowDown'].includes(e.key)) return
      if ((e.target as HTMLElement)?.closest?.('.intro-classic')) return
      onStart()
    }
    window.addEventListener('keydown', start)
    window.addEventListener('wheel', start, { passive: true })
    window.addEventListener('touchmove', start, { passive: true })
    return () => {
      window.removeEventListener('keydown', start)
      window.removeEventListener('wheel', start)
      window.removeEventListener('touchmove', start)
    }
  }, [onStart])

  const motes = useMemo(() => {
    const r = rng(5)
    return Array.from({ length: 36 }, () => ({ x: r() * 100, y: r() * 100, d: 4 + r() * 6, delay: -r() * 8, s: r() > 0.7 ? 4 : 2 }))
  }, [])

  const [first, ...rest] = name.toUpperCase().split(' ')

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
      transition={{ duration: 0.6 }}
      onClick={onStart}
    >
      <div className="intro-motes" aria-hidden>
        {motes.map((m, i) => (
          <i key={i} style={{ left: `${m.x}%`, top: `${m.y}%`, width: m.s, height: m.s, animationDuration: `${m.d}s`, animationDelay: `${m.delay}s` }} />
        ))}
      </div>
      <div className="intro-inner">
        <motion.div className="intro-eyebrow" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          ◆ AN INTERACTIVE PORTFOLIO ◆
        </motion.div>
        <motion.h1 className="intro-title" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, type: 'spring', stiffness: 200 }}>
          <span>{first}</span>
          {rest.length > 0 && <span className="intro-title-2">{rest.join(' ')}</span>}
        </motion.h1>
        <motion.div className="intro-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          THE JOURNEY
        </motion.div>
        <motion.p className="intro-tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          {tagline}
        </motion.p>
        <motion.button
          className="intro-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          onClick={(e) => {
            e.stopPropagation()
            onStart()
          }}
        >
          <span className="blink">▶</span> PRESS START
        </motion.button>
        <motion.div className="intro-controls" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
          <span><kbd>SCROLL</kbd> or <kbd>←</kbd><kbd>→</kbd> or <kbd>SWIPE</kbd> to walk</span>
        </motion.div>
        <button
          className="intro-classic"
          onClick={(e) => {
            e.stopPropagation()
            onClassic()
          }}
        >
          In a hurry? View the classic version →
        </button>
      </div>
    </motion.div>
  )
}
