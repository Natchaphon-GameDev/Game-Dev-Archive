import { DEVLOG } from '../../data'
import { ChapterHeader } from '../atoms/ChapterHeader'
import { AsciiRule } from '../atoms/AsciiRule'
import { Reveal } from '../atoms/Reveal'
import { useIsMobile } from '../../hooks/useIsMobile'

export function Devlog() {
  const isMobile = useIsMobile()

  return (
    <section id="devlog" data-screen-label="03 Devlog" style={{ paddingTop: 4 }}>
      <ChapterHeader idx={3} title="PROCESS / DEVLOG" file="devlog/2026.md" kicker="ch.03 / recent commits, talks, jams" />

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr', gap: 0, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <Reveal stagger style={{ borderRight: isMobile ? 'none' : '1px solid var(--rule)', borderBottom: isMobile ? '1px solid var(--rule)' : 'none' }}>
          {DEVLOG.map((d, i) => (
            <article key={i} style={{ padding: isMobile ? '16px 0' : '20px 22px', borderBottom: i < DEVLOG.length - 1 ? '1px solid var(--rule)' : 'none', display: 'grid', gridTemplateColumns: isMobile ? '80px 1fr' : '120px 1fr', gap: 12 }}>
              <div>
                <div className="micro">{d.d}</div>
                <div className="filename" style={{ marginTop: 6 }}><b>entry_{String(DEVLOG.length - i).padStart(2, '0')}</b></div>
              </div>
              <div>
                <h3 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: isMobile ? 14 : 16, fontWeight: 400, lineHeight: 1.3, letterSpacing: '-0.01em' }}>{d.t}</h3>
                <p style={{ margin: '8px 0 0', fontFamily: 'var(--mono)', fontSize: isMobile ? 15 : 17, lineHeight: 1.5 }}>{d.body}</p>
                <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span className="badge">read ↗</span>
                  <span className="badge">commits</span>
                  {!isMobile && <span className="badge">notes</span>}
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        <aside style={{ padding: isMobile ? '16px 0' : 22 }}>
          <div className="micro">▸ commit graph / last 12 weeks</div>
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: isMobile ? 3 : 4 }}>
            {Array.from({ length: 12 * 7 }).map((_, i) => {
              const v = (Math.sin(i * 1.3) + 1) / 2 + (i % 11 === 0 ? 0.4 : 0)
              const op = Math.min(1, 0.1 + v * 0.9)
              return <div key={i} style={{ aspectRatio: '1/1', background: `color-mix(in srgb, var(--accent) ${op * 100}%, var(--bg-2))` }} />
            })}
          </div>
          <div className="micro" style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between' }}><span>less</span><span>more</span></div>

          <AsciiRule text="now reading" />
          <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', fontSize: isMobile ? 15 : 16, lineHeight: 1.6 }}>
            <li className="muted">▢ Game Feel — Steve Swink</li>
            <li className="muted">▢ Designing Games — Tynan Sylvester</li>
            <li className="muted">▢ A Theory of Fun — Raph Koster</li>
            <li className="muted">▢ Half-Real — Jesper Juul</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
