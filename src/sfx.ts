let ctx: AudioContext | null = null
let muted = localStorage.getItem('pd_muted') === '1'

function ensure(): AudioContext {
  if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  return ctx
}

function blip({ freq = 440, dur = 0.08, type = 'square' as OscillatorType, vol = 0.05, slide = 0 } = {}) {
  if (muted) return
  try {
    const c = ensure()
    const o = c.createOscillator()
    const g = c.createGain()
    o.type = type
    o.frequency.value = freq
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), c.currentTime + dur)
    g.gain.value = vol
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur)
    o.connect(g)
    g.connect(c.destination)
    o.start()
    o.stop(c.currentTime + dur)
  } catch (_) {}
}

function chord(freqs: number[], dur = 0.12) {
  freqs.forEach((f, i) => setTimeout(() => blip({ freq: f, dur }), i * 30))
}

export const SFX = {
  select:      () => blip({ freq: 880, dur: 0.06, vol: 0.06 }),
  open:        () => chord([523, 784, 1046], 0.08),
  close:       () => blip({ freq: 220, dur: 0.1, slide: -120, vol: 0.05 }),
  chapter:     () => chord([440, 660], 0.07),
  boot:        () => chord([262, 392, 523, 784], 0.1),
  coin:        () => chord([988, 1318], 0.08),
  achievement: () => chord([523, 659, 784, 1046], 0.1),
  blip,
  setMuted: (v: boolean) => { muted = v; localStorage.setItem('pd_muted', v ? '1' : '0') },
  isMuted: () => muted,
}
