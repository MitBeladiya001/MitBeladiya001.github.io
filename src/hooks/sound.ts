/** 8-bit style blips made with WebAudio. No audio files needed. */
let ctx: AudioContext | null = null
let enabled = false

export const sound = {
  get enabled() {
    return enabled
  },
  set(on: boolean) {
    enabled = on
    if (on && !ctx) ctx = new AudioContext()
    if (on) ctx?.resume()
  },
  play(notes: number[], type: OscillatorType = 'square', step = 0.07, volume = 0.05) {
    if (!enabled || !ctx) return
    const t0 = ctx.currentTime
    notes.forEach((freq, i) => {
      const osc = ctx!.createOscillator()
      const gain = ctx!.createGain()
      osc.type = type
      osc.frequency.value = freq
      const t = t0 + i * step
      gain.gain.setValueAtTime(volume, t)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + step * 1.6)
      osc.connect(gain).connect(ctx!.destination)
      osc.start(t)
      osc.stop(t + step * 1.7)
    })
  },
  coin() {
    this.play([988, 1319])
  },
  open() {
    this.play([523, 784], 'triangle', 0.06, 0.08)
  },
  level() {
    this.play([523, 659, 784, 1047], 'square', 0.09)
  },
}
