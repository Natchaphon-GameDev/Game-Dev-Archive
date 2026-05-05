import { useEffect, useState } from 'react'
import { Game } from './data'
import { useTweaks, TWEAK_DEFAULTS, Tweaks } from './hooks/useTweaks'
import { SFX } from './sfx'

import { Hero } from './components/sections/Hero'
import { Showroom } from './components/sections/Showroom'
import { About } from './components/sections/About'
import { Devlog } from './components/sections/Devlog'
import { Awards } from './components/sections/Awards'
import { Contact } from './components/sections/Contact'

import { BootSequence } from './components/effects/BootSequence'
import { GlitchOverlay } from './components/effects/GlitchOverlay'
import { Achievements } from './components/effects/Achievements'
import { Mascot } from './components/effects/Mascot'
import { MiniMap } from './components/effects/MiniMap'
import { KonamiListener } from './components/effects/KonamiListener'
import { ChapterAccentShift } from './components/effects/ChapterAccentShift'
import { NowPlaying } from './components/effects/NowPlaying'
import { CursorRole } from './components/effects/CursorRole'

import {
  TweaksPanel, TweakSection, TweakRadio,
  TweakColor, TweakToggle, TweakSelect, TweakButton,
} from './components/TweaksPanel'

// THREE.JS integration point — import and mount a canvas here when ready:
// import { ThreeScene } from './three/ThreeScene'

function applyTweaks(t: Tweaks) {
  const html = document.documentElement
  html.dataset.theme = t.theme
  if (!t.accentShift) html.style.setProperty('--accent', t.accent)
  document.body.classList.toggle('show-grid', t.showGrid)
  document.body.classList.toggle('no-cursor', !t.showCursor)
  document.body.classList.toggle('scanlines', t.scanlines)

  const root = document.getElementById('root')
  if (root) {
    if (t.density === 'dense')  { root.style.fontSize = '16px'; root.style.margin = '40px 24px 26px 24px' }
    else if (t.density === 'airy') { root.style.fontSize = '20px'; root.style.margin = '40px 56px 26px 56px' }
    else { root.style.fontSize = ''; root.style.margin = '40px 32px 26px 32px' }
  }

  html.style.setProperty('--mono', `'${t.monoFont}', ui-monospace, Menlo, monospace`)
  html.style.setProperty('--display', `'${t.displayFont}', 'VT323', monospace`)
  SFX.setMuted(!t.sound)
}

export default function App() {
  const [open, setOpen] = useState<Game | null>(null)
  const [booted, setBooted] = useState(() => { try { return sessionStorage.getItem('pd_booted') === '1' } catch { return false } })
  const [devMode, setDevMode] = useState(false)
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS)

  useEffect(() => { applyTweaks(tweaks) }, [tweaks])
  useEffect(() => { document.body.classList.toggle('dev-mode', devMode) }, [devMode])

  // top crumb breadcrumb
  useEffect(() => {
    if (!booted) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('section[data-screen-label]'))
    const crumb = document.getElementById('crumb-chapter')
    const MAP: Record<string, string> = {
      '00 Intro':    '00 · index',
      '01 Showroom': '01 · showroom',
      '02 About':    '02 · about',
      '03 Devlog':   '03 · devlog',
      '04 Awards':   '04 · awards',
      '05 Contact':  '05 · contact',
    }
    function onScroll() {
      let active = els[0]!
      const y = window.scrollY + 120
      for (const el of els) if (el.offsetTop <= y) active = el
      if (crumb) crumb.textContent = MAP[active.dataset.screenLabel ?? ''] ?? active.dataset.screenLabel ?? ''
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [booted])

  // apply grid on mount
  useEffect(() => { document.body.classList.add('show-grid') }, [])

  return (
    <>
      {!booted && <BootSequence onDone={() => setBooted(true)} />}

      <Hero />
      <Showroom open={open} setOpen={setOpen} />
      <About />
      <Devlog />
      <Awards />
      <Contact />

      <GlitchOverlay />
      <Achievements />
      <Mascot />
      <MiniMap />
      <NowPlaying />
      <CursorRole />
      <ChapterAccentShift enabled={tweaks.accentShift} />
      <KonamiListener onUnlock={() => setDevMode((v) => !v)} />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Theme">
          <TweakRadio label="Mode" value={tweaks.theme} onChange={(v) => setTweak('theme', v as Tweaks['theme'])}
            options={[{ value: 'paper', label: 'Paper' }, { value: 'ink', label: 'Ink' }, { value: 'terminal', label: 'Term' }]} />
          <TweakColor label="Accent" value={tweaks.accent} onChange={(v) => setTweak('accent', v)} />
          <TweakToggle label="Per-chapter accent" value={tweaks.accentShift} onChange={(v) => setTweak('accentShift', v)} />
        </TweakSection>

        <TweakSection title="Layout">
          <TweakRadio label="Density" value={tweaks.density} onChange={(v) => setTweak('density', v as Tweaks['density'])}
            options={[{ value: 'dense', label: 'Dense' }, { value: 'comfortable', label: 'Comf.' }, { value: 'airy', label: 'Airy' }]} />
          <TweakSelect label="Body font" value={tweaks.monoFont} onChange={(v) => setTweak('monoFont', v)}
            options={[
              { value: 'VT323',          label: 'VT323 (pixel)' },
              { value: 'Silkscreen',     label: 'Silkscreen (pixel)' },
              { value: 'DotGothic16',    label: 'DotGothic16 (pixel)' },
              { value: 'Press Start 2P', label: 'Press Start 2P' },
              { value: 'JetBrains Mono', label: 'JetBrains Mono' },
            ]} />
          <TweakSelect label="Display font" value={tweaks.displayFont} onChange={(v) => setTweak('displayFont', v)}
            options={[
              { value: 'Press Start 2P', label: 'Press Start 2P' },
              { value: 'Silkscreen',     label: 'Silkscreen' },
              { value: 'VT323',          label: 'VT323' },
              { value: 'DotGothic16',    label: 'DotGothic16' },
            ]} />
        </TweakSection>

        <TweakSection title="Chrome">
          <TweakToggle label="Page grid"       value={tweaks.showGrid}    onChange={(v) => setTweak('showGrid', v)} />
          <TweakToggle label="Crosshair cursor" value={tweaks.showCursor} onChange={(v) => setTweak('showCursor', v)} />
          <TweakToggle label="CRT scanlines"   value={tweaks.scanlines}   onChange={(v) => setTweak('scanlines', v)} />
          <TweakToggle label="8-bit sound"     value={tweaks.sound}       onChange={(v) => setTweak('sound', v)} />
          <TweakToggle label="Dev mode (konami)" value={devMode}          onChange={(v) => setDevMode(v)} />
          <TweakButton label="Replay boot"     onClick={() => { sessionStorage.removeItem('pd_booted'); setBooted(false) }} />
        </TweakSection>
      </TweaksPanel>
    </>
  )
}
