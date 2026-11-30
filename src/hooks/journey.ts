/**
 * A tiny animation loop that maps native page scroll to a smoothed
 * "camera" position. Components subscribe and write styles directly,
 * so React does not re-render on every frame.
 */
export interface Frame {
  camera: number
  velocity: number
  progress: number
}

export type Journey = ReturnType<typeof createJourney>

export function createJourney() {
  const listeners = new Set<(f: Frame) => void>()
  const frame: Frame = { camera: 0, velocity: 0, progress: 0 }
  let current = 0
  let max = 1
  let reduced = false
  let raf = 0
  let wasMoving = true
  let force = true

  const tick = () => {
    const target = Math.min(Math.max(window.scrollY, 0), max)
    const prev = current
    current = reduced ? target : current + (target - current) * 0.12
    if (Math.abs(target - current) < 0.25) current = target
    const velocity = current - prev
    const moving = Math.abs(velocity) > 0.01
    if (moving || wasMoving || force) {
      frame.camera = current
      frame.velocity = velocity
      frame.progress = max > 0 ? current / max : 0
      listeners.forEach((l) => l(frame))
      force = false
    }
    wasMoving = moving
    raf = requestAnimationFrame(tick)
  }

  return {
    frame,
    start() {
      cancelAnimationFrame(raf)
      current = window.scrollY
      force = true
      raf = requestAnimationFrame(tick)
    },
    stop() {
      cancelAnimationFrame(raf)
    },
    setMax(m: number) {
      max = Math.max(1, m)
      force = true
    },
    setReduced(r: boolean) {
      reduced = r
    },
    refresh() {
      force = true
    },
    subscribe(fn: (f: Frame) => void) {
      listeners.add(fn)
      fn(frame)
      return () => {
        listeners.delete(fn)
      }
    },
  }
}
