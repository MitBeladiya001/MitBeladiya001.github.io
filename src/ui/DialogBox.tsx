import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import type { Profile } from '../data/profile'
import type { Stop } from '../world/layout'

function Typewriter({ text, instant }: { text: string; instant: boolean }) {
  const [n, setN] = useState(instant ? text.length : 0)
  useEffect(() => {
    if (instant) return
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) clearInterval(id)
        return Math.min(v + 1, text.length)
      })
    }, 32)
    return () => clearInterval(id)
  }, [text, instant])
  return (
    <span aria-label={text}>
      <span aria-hidden>{text.slice(0, n)}</span>
      {n < text.length && <span className="caret" aria-hidden>▌</span>}
    </span>
  )
}

const groupSkills = (p: Profile) => {
  const map = new Map<string, string[]>()
  p.skills.forEach((s) => map.set(s.group, [...(map.get(s.group) ?? []), s.name]))
  return [...map]
}

const Link = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="btn" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
    {children}
  </a>
)

function Content({ stop, profile, instant, onReplay }: { stop: Stop; profile: Profile; instant: boolean; onReplay: () => void }) {
  const p = profile
  switch (stop.kind) {
    case 'origin':
      return (
        <>
          <div className="dlg-kicker">LV 1 · ORIGIN</div>
          <h2 className="dlg-title">
            <Typewriter text={`Hi, I'm ${p.name}.`} instant={instant} />
          </h2>
          <p className="dlg-sub">
            {p.title} · {p.location}
          </p>
          <p>{p.bio}</p>
          <p className="side-quest">★ SIDE QUEST: {p.funFact}</p>
        </>
      )
    case 'forge':
      return (
        <>
          <div className="dlg-kicker">SKILL FORGE</div>
          <h2 className="dlg-title">
            <Typewriter text="Every tool here was forged by hand." instant={instant} />
          </h2>
          <p>Keep walking to collect {p.skills.length} skill gems ▶</p>
          {groupSkills(p).map(([group, names]) => (
            <div key={group} className="skill-group">
              <div className="skill-group-name">{group}</div>
              <div className="chips">
                {names.map((n) => (
                  <span key={n} className="chip">
                    {n}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </>
      )
    case 'project': {
      const pr = p.projects[stop.index]
      return (
        <>
          <div className="dlg-kicker">
            QUEST {stop.index + 1}/{p.projects.length}
          </div>
          <h2 className="dlg-title" style={{ color: pr.color }}>
            <Typewriter text={pr.name} instant={instant} />
          </h2>
          <p>{pr.description}</p>
          <div className="btns tight">
            {pr.live && <Link href={pr.live}>▶ Live demo</Link>}
            {pr.repo && <Link href={pr.repo}>{'</>'} Code</Link>}
          </div>
          <ul className="dlg-list">
            {pr.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="chips">
            {pr.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          {pr.image && <img className="dlg-img" src={pr.image} alt={`${pr.name} screenshot`} />}
        </>
      )
    }
    case 'milestone': {
      const m = p.timeline[stop.index]
      return (
        <>
          <div className="dlg-kicker">
            {m.kind === 'education' ? '🎓 EDUCATION' : '💼 EXPERIENCE'} · {m.year}
          </div>
          <h2 className="dlg-title">
            <Typewriter text={m.title} instant={instant} />
          </h2>
          <p className="dlg-sub">
            @ {m.org}
            {m.place && <> · {m.place}</>}
          </p>
          <p>{m.detail}</p>
          {m.points && (
            <ul className="dlg-list">
              {m.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </>
      )
    }
    case 'trophy': {
      const a = p.achievements[stop.index]
      return (
        <>
          <div className="dlg-kicker">🏆 ACHIEVEMENT UNLOCKED{a.year ? ` · ${a.year}` : ''}</div>
          <h2 className="dlg-title gold">
            <Typewriter text={a.title} instant={instant} />
          </h2>
          <p>{a.detail}</p>
        </>
      )
    }
    case 'portal':
      return (
        <>
          <div className="dlg-kicker">FINAL LEVEL · PORTAL</div>
          <h2 className="dlg-title">
            <Typewriter text="You reached the end… for now." instant={instant} />
          </h2>
          <p>The next chapter could be one we write together. Step through the portal:</p>
          <div className="btns">
            {p.contact.email && <Link href={`mailto:${p.contact.email}`}>✉ Email me</Link>}
            {p.contact.github && <Link href={p.contact.github}>GitHub</Link>}
            {p.contact.linkedin && <Link href={p.contact.linkedin}>LinkedIn</Link>}
            {p.contact.leetcode && <Link href={p.contact.leetcode}>LeetCode</Link>}
            {p.contact.codeforces && <Link href={p.contact.codeforces}>Codeforces</Link>}
            {p.contact.twitter && <Link href={p.contact.twitter}>Twitter</Link>}
            {p.contact.resume && <Link href={p.contact.resume}>📜 Resume</Link>}
          </div>
          <button className="btn ghost" onClick={onReplay}>
            ↺ Replay journey
          </button>
        </>
      )
    default:
      return null
  }
}

export function DialogBox(props: { stop: Stop | null; profile: Profile; reduced: boolean; onReplay: () => void }) {
  const { stop } = props
  return (
    <div className="dialog-slot" aria-live="polite">
      <AnimatePresence mode="wait">
        {stop && (
          <motion.section
            key={stop.id}
            className={`dialog pixel-box dlg-${stop.kind}`}
            initial={props.reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={props.reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            <Content stop={stop} profile={props.profile} instant={props.reduced} onReplay={props.onReplay} />
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  )
}
