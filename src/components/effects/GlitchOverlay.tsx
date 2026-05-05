import { useEffect, useRef, useState } from 'react'
import { SFX } from '../../sfx'

export function GlitchOverlay() {
  const [show, setShow] = useState(false)
  const lastChapter = useRef<string | null>(null)

  useEffect(() => {
    function onScroll() {
      const els = Array.from(document.querySelectorAll<HTMLElement>('section[data-screen-label]'))
      const y = window.scrollY + 200
      let active = els[0]
      for (const el of els) if (el.offsetTop <= y) active = el
      const lab = active?.dataset.screenLabel
      if (lab && lab !== lastChapter.current) {
        if (lastChapter.current !== null) { setShow(true); SFX.chapter(); setTimeout(() => setShow(false), 320) }
        lastChapter.current = lab
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9000, pointerEvents: 'none', mixBlendMode: 'difference', animation: 'glitch .32s steps(6)' }}>
      <style>{`@keyframes glitch {
        0%   { background: rgba(255,0,0,0.4);   transform: translate(-4px,0); }
        20%  { background: rgba(0,255,255,0.4); transform: translate(4px,1px); }
        40%  { background: rgba(255,0,255,0.3); transform: translate(-2px,-1px); }
        60%  { background: rgba(255,255,0,0.3); transform: translate(2px,0); }
        100% { background: transparent;         transform: translate(0,0); }
      }`}</style>
    </div>
  )
}
