import { useEffect, useRef, useState } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'

interface Props {
  idx: number
  title: string
  file: string
  kicker?: string
}

function useTypeOn(text: string, speed = 28, trigger = true) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!trigger) return
    let i = 0; setOut('')
    const id = setInterval(() => {
      i++; setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, trigger, speed])
  return out
}

export function ChapterHeader({ idx, title, file, kicker }: Props) {
  const num = String(idx).padStart(2, '0')
  const ref = useRef<HTMLDivElement>(null)
  const [trigger, setTrigger] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { setTrigger(true); io.unobserve(el) } })
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const typed = useTypeOn(title, 26, trigger)

  if (isMobile) {
    return (
      <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '56px 1fr', alignItems: 'end', gap: 14, padding: '36px 0 14px' }}>
        <div style={{ borderTop: '2px solid var(--rule)', paddingTop: 8 }}>
          <div style={{ fontSize: 12, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>ch.</div>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 400, fontSize: 32, lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--accent)' }}>{num}</div>
        </div>
        <div style={{ borderTop: '2px solid var(--rule)', paddingTop: 8 }}>
          {kicker && <div className="micro" style={{ marginBottom: 4, fontSize: 11 }}>{kicker}</div>}
          <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontWeight: 400, fontSize: 22, letterSpacing: '-0.01em', textTransform: 'uppercase', lineHeight: 1.2 }}>
            {typed || title}<span style={{ animation: 'blink 1s steps(1) infinite', color: 'var(--accent)' }}>_</span>
          </h2>
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} style={{
      display: 'grid', gridTemplateColumns: '120px 1fr auto',
      alignItems: 'end', gap: 24, padding: '56px 0 18px',
    }}>
      <div style={{ borderTop: '2px solid var(--rule)', paddingTop: 10 }}>
        <div style={{ fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>chapter</div>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 400, fontSize: 44, lineHeight: 1, letterSpacing: '-0.02em', color: 'var(--accent)' }}>{num}</div>
      </div>
      <div style={{ borderTop: '2px solid var(--rule)', paddingTop: 10 }}>
        {kicker && <div className="micro" style={{ marginBottom: 6 }}>{kicker}</div>}
        <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontWeight: 400, fontSize: 32, letterSpacing: '-0.01em', textTransform: 'uppercase', lineHeight: 1.15 }}>
          {typed || title}<span style={{ animation: 'blink 1s steps(1) infinite', color: 'var(--accent)' }}>_</span>
        </h2>
      </div>
      <div style={{ borderTop: '2px solid var(--rule)', paddingTop: 10, textAlign: 'right' }}>
        <div className="filename"><span>file ▸</span> <b>{file}</b></div>
      </div>
    </div>
  )
}
