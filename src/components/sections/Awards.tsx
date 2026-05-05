import { AWARDS } from '../../data'
import { ChapterHeader } from '../atoms/ChapterHeader'
import { Marquee } from '../atoms/Marquee'
import { Reveal } from '../atoms/Reveal'

export function Awards() {
  return (
    <section id="awards" data-screen-label="04 Awards" style={{ paddingTop: 4 }}>
      <ChapterHeader idx={4} title="AWARDS / PRESS" file="awards/log.csv" kicker={`ch.04 / ${AWARDS.length} entries · 2022`} />

      <Reveal stagger style={{ borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr 1fr 1.6fr 60px', padding: '8px 16px', fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)', borderBottom: '1px dashed var(--rule)' }}>
          <span>year</span><span>title</span><span>game</span><span>note</span><span style={{ textAlign: 'right' }}>—</span>
        </div>
        {AWARDS.map((a, i) => (
          <a
            href={a.url ?? '#'}
            target={a.url ? '_blank' : undefined}
            rel="noopener noreferrer"
            key={i}
            style={{ display: 'grid', gridTemplateColumns: '70px 1fr 1fr 1.6fr 60px', padding: '16px', borderBottom: i < AWARDS.length - 1 ? '1px solid var(--rule)' : 'none', alignItems: 'baseline', color: 'var(--ink)' }}
          >
            <span style={{ fontFamily: 'var(--display)', fontSize: 18 }}>{a.y}</span>
            <span style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.02em' }}>{a.t}</span>
            <span className="muted" style={{ fontSize: 15 }}>{a.g}</span>
            <span style={{ maxWidth: 480, lineHeight: 1.45, fontSize: 15 }}>{a.body}</span>
            <span style={{ textAlign: 'right', color: 'var(--accent)' }}>↗</span>
          </a>
        ))}
      </Reveal>

      <Marquee items={['Depa Game Accelerator', 'Nintendo Switch', 'Global Game Jam', 'Game Talent Showcase', 'IFIT Game Jam', 'Bangkok University']} speed={48} />
    </section>
  )
}
