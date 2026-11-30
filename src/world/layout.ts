import type { Profile } from '../data/profile'

export type StopKind = 'origin' | 'forge' | 'skill' | 'project' | 'milestone' | 'trophy' | 'portal'

export interface Stop {
  id: string
  kind: StopKind
  /** world x position in px */
  x: number
  chapter: number
  index: number
}

export interface Chapter {
  id: number
  name: string
  x: number
}

export interface Layout {
  stops: Stop[]
  chapters: Chapter[]
  /** where the character stands on screen (px from left) */
  charOffset: number
  /** maximum camera x == scroll distance */
  cameraMax: number
  worldWidth: number
}

/** Turns the profile into positions on a horizontal road. */
export function buildLayout(p: Profile, vw: number): Layout {
  const mobile = vw < 700
  const gap = mobile ? 0.8 : 1
  const charOffset = Math.round(vw * (mobile ? 0.18 : 0.28))
  const stops: Stop[] = []
  const chapters: Chapter[] = []
  let x = charOffset + 240

  const chapter = (name: string) => {
    chapters.push({ id: chapters.length, name, x })
    return chapters.length - 1
  }
  const add = (kind: StopKind, c: number, index = 0) =>
    stops.push({ id: `${kind}-${index}`, kind, x, chapter: c, index })

  let c = chapter('Origin')
  add('origin', c)
  x += 950 * gap

  c = chapter('Skill Forge')
  add('forge', c)
  x += 420
  p.skills.forEach((_, i) => {
    add('skill', c, i)
    x += 180
  })
  x += 520 * gap

  if (p.projects.length) {
    c = chapter('Projects')
    p.projects.forEach((_, i) => {
      add('project', c, i)
      x += 840 * gap
    })
  }

  if (p.timeline.length) {
    c = chapter('The Road')
    p.timeline.forEach((_, i) => {
      add('milestone', c, i)
      x += 640 * gap
    })
  }

  if (p.achievements.length) {
    c = chapter('Trophy Hall')
    p.achievements.forEach((_, i) => {
      add('trophy', c, i)
      x += 520 * gap
    })
  }

  x += 160
  c = chapter('Portal')
  add('portal', c)

  const cameraMax = x - charOffset
  return { stops, chapters, charOffset, cameraMax, worldWidth: cameraMax + vw + 200 }
}

/** deterministic pseudo random generator */
export function rng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
