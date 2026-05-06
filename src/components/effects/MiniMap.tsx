import { useEffect, useState } from 'react'
import { SFX } from '../../sfx'

const LABELS = ['INTRO', 'SHOW', 'ABOUT', 'LOG', 'AWRD', 'CTCT']

export function MiniMap() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    function onScroll() {
      const els = Array.from(document.querySelectorAll<HTMLElement>('section[data-screen-label]'))
      const y = window.scrollY + 200
      let idx = 0
      els.forEach((el, i) => { if (el.offsetTop <= y) idx = i })
      setActive(idx)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function jumpTo(i: number) {
    const el = document.querySelectorAll<HTMLElement>('section[data-screen-label]')[i]
    if (el) { window.scrollTo({ top: el.offsetTop - 50, behavior: 'smooth' }); SFX.select() }
  }

  return (
    <div id="minimap" style={{ position: 'fixed', top: 52, right: 44, zIndex: 110, background: 'var(--bg)', border: '1px solid var(--rule)', padding: 8, fontFamily: 'var(--mono)' }}>
      <div className="micro" style={{ marginBottom: 6, fontSize: 10, color: 'var(--accent)' }}>● MAP</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 3, width: 90 }}>
        {LABELS.map((l, i) => (
          <button key={i} onClick={() => jumpTo(i)} style={{ background: i === active ? 'var(--accent)' : 'var(--bg-2)', color: i === active ? '#fff' : 'var(--ink)', border: '1px solid var(--rule)', padding: '5px 0', fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: '0.04em', cursor: 'pointer' }}>{l}</button>
        ))}
      </div>
    </div>
  )
}
