import { useEffect, useRef, useState } from 'react'
import { SFX } from '../../sfx'

interface Toast { id: string; label: string }

export function Achievements() {
  const [toasts, setToasts] = useState<Toast[]>([])
  const seen = useRef(new Set<string>(JSON.parse(localStorage.getItem('pd_achievements') || '[]') as string[]))
  const opens = useRef(parseInt(localStorage.getItem('pd_opens') || '0', 10))

  function unlock(id: string, label: string) {
    if (seen.current.has(id)) return
    seen.current.add(id)
    localStorage.setItem('pd_achievements', JSON.stringify([...seen.current]))
    SFX.achievement()
    setToasts((t) => [...t, { id: id + Math.random(), label }])
    setTimeout(() => setToasts((t) => t.slice(1)), 3600)
  }

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? window.scrollY / max : 0
      if (pct > 0.97) unlock('scroll-end', '✦ scrolled the whole archive')
      if (pct > 0.5)  unlock('scroll-half', '✦ halfway hero')
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    function onOpen() {
      opens.current += 1
      localStorage.setItem('pd_opens', String(opens.current))
      if (opens.current >= 1)  unlock('open-1',  '✦ opened your first cartridge')
      if (opens.current >= 5)  unlock('open-5',  '✦ opened 5 cartridges')
      if (opens.current >= 10) unlock('open-10', '✦ archivist — opened all 10')
    }
    window.addEventListener('pd:open', onOpen)

    function onKonami() { unlock('konami', '✦ KONAMI — dev mode unlocked') }
    window.addEventListener('pd:konami', onKonami)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pd:open', onOpen)
      window.removeEventListener('pd:konami', onKonami)
    }
  }, [])

  return (
    <div style={{ position: 'fixed', right: 44, bottom: 38, zIndex: 500, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
      {toasts.map((t) => (
        <div key={t.id} style={{ background: 'var(--ink)', color: 'var(--bg)', padding: '10px 14px', fontFamily: 'var(--display)', fontSize: 11, letterSpacing: '0.06em', border: '2px solid var(--accent)', animation: 'toast-in .3s ease', boxShadow: '4px 4px 0 var(--accent)' }}>
          <div style={{ color: 'var(--accent)', fontSize: 9, marginBottom: 4 }}>ACHIEVEMENT</div>
          <div>{t.label}</div>
        </div>
      ))}
    </div>
  )
}
