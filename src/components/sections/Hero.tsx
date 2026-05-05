import { useEffect, useMemo, useState } from 'react'
import { GAMES } from '../../data'
import { Parallax } from '../atoms/Parallax'
import { Placeholder } from '../atoms/Placeholder'
import { Reveal } from '../atoms/Reveal'

export function Hero() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 80)
    return () => clearInterval(id)
  }, [])

  const bars = useMemo(() => Array.from({ length: 48 }, (_, i) => i), [])

  return (
    <section data-screen-label="00 Intro" style={{ paddingTop: 28 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 16, paddingBottom: 14, borderBottom: '1px solid var(--rule)' }}>
        <div className="micro">▸ ch.00 / index ▸ pruek-dev / portfolio ▸ build 2026.05.05_a</div>
        <div className="micro blink">scroll ↓ to enter</div>
      </div>

      <Parallax speed={0.6} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 0, borderBottom: '1px solid var(--rule)' }}>
        <div style={{ padding: '32px 28px 28px 0', borderRight: '1px solid var(--rule)' }}>
          <div className="micro" style={{ marginBottom: 12 }}><span className="hot">●</span> portfolio / 11 entries / 2019—2022</div>
          <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontWeight: 400, fontSize: 'clamp(40px, 7vw, 112px)', lineHeight: 1.05, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
            <span className="par-y" style={{ display: 'inline-block' }}>PRUEK</span><br/>
            <span style={{ color: 'var(--accent)' }} className="par-y2">GAME—DEV</span><br/>
            ARCHIVE.
          </h1>
          <div style={{ marginTop: 22, maxWidth: 560, fontFamily: 'var(--mono)', fontSize: 18, lineHeight: 1.4 }}>
            <p style={{ margin: 0 }}>
              Eleven student-built games. Four years.<br/>
              Source files, not screenshots; build numbers, not adjectives.<br/>
              <span className="muted">// scroll vertically to read · scroll horizontally to play.</span>
            </p>
          </div>
          <div style={{ marginTop: 28, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href="#showroom" className="badge solid">▶ enter showroom</a>
            <a href="#about" className="badge">about_me.txt</a>
            <a href="#contact" className="badge">contact ↗</a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 16px', borderBottom: '1px solid var(--rule)' }}>
            <div className="micro" style={{ marginBottom: 6 }}>SYS / boot.log</div>
            <pre style={{ margin: 0, fontFamily: 'var(--mono)', fontSize: 15, lineHeight: 1.4, color: 'var(--ink-2)' }}>{`> mounting /portfolio ............ ok
> loading 10 entries ............. ok
> verify checksums ............... ok
> attaching audio bus ............ ok
> ready. press [↓] to descend.`}</pre>
          </div>

          <Placeholder label="reel · loop_v3.mp4" meta="01:24" ratio="4/3" />

          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--rule)' }}>
            <div className="micro" style={{ marginBottom: 8 }}>SPECTRUM / live</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 38 }}>
              {bars.map((i) => {
                const h = 8 + ((Math.sin((tick + i * 1.7) * 0.3) + 1) / 2) * 30 + (i % 3) * 2
                return <div key={i} style={{ flex: 1, height: h, background: i % 7 === 0 ? 'var(--accent)' : 'var(--ink)', transition: 'height .12s' }} />
              })}
            </div>
          </div>

          <div style={{ padding: '10px 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            <div>games <b style={{ color: 'var(--ink)' }}>11</b></div>
            <div>engines <b style={{ color: 'var(--ink)' }}>2</b></div>
            <div>jams <b style={{ color: 'var(--ink)' }}>2</b></div>
            <div>awards <b style={{ color: 'var(--ink)' }}>4</b></div>
          </div>
        </div>
      </Parallax>

      <Reveal stagger style={{ borderBottom: '1px solid var(--rule)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0' }}>
          <div className="micro">index / G01—G10</div>
          <div className="micro blink">↓ scroll to ch.01</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${GAMES.length}, 1fr)`, gap: 0, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
          {GAMES.map((g, i) => (
            <a key={g.id} href="#showroom" style={{ padding: '10px 8px', borderRight: i < GAMES.length - 1 ? '1px solid var(--rule)' : 'none', fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 84, background: 'var(--bg)' }}>
              <div className="muted">{g.id}</div>
              <div style={{ fontWeight: 700, color: 'var(--ink)', fontSize: 14, lineHeight: 1.15 }}>{g.title}</div>
              <div className="muted">{g.year}</div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
