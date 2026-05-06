import { SKILLS } from '../../data'
import { ChapterHeader } from '../atoms/ChapterHeader'
import { AsciiRule } from '../atoms/AsciiRule'
import { Reveal } from '../atoms/Reveal'
import { useIsMobile } from '../../hooks/useIsMobile'

export function About() {
  const isMobile = useIsMobile()

  return (
    <section id="about" data-screen-label="02 About" style={{ paddingTop: 4 }}>
      <ChapterHeader idx={2} title="ABOUT / BIO" file="about/me.txt" kicker="ch.02 / who is making these" />

      <Reveal style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.4fr', gap: 0, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ padding: isMobile ? '16px 0' : 22, borderRight: isMobile ? 'none' : '1px solid var(--rule)', borderBottom: isMobile ? '1px solid var(--rule)' : 'none' }}>
          <div style={{ marginTop: 12, fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            <div>name <b style={{ color: 'var(--ink)' }}>NATCHAPHON SIRISANGSAWANG</b></div>
            <div>nickname <b style={{ color: 'var(--ink)' }}>PRUEK (พฤกษ์)</b></div>
            <div>nationality <b style={{ color: 'var(--ink)' }}>THAI</b></div>
            <div>degree <b style={{ color: 'var(--ink)' }}>GAME &amp; INTERACTIVE MEDIA</b></div>
            <div>university <b style={{ color: 'var(--ink)' }}>BANGKOK UNIVERSITY · GPA 3.95</b></div>
            <div>years <b style={{ color: 'var(--ink)' }}>2019 — 2022</b></div>
            <div style={{ marginTop: 8 }}>status <b style={{ color: 'var(--accent)' }}>● open to opportunities</b></div>
          </div>
        </div>

        <div style={{ padding: isMobile ? '16px 0' : 22 }}>
          <div className="micro">/about/bio.md</div>
          <p style={{ marginTop: 10, fontSize: isMobile ? 16 : 18, lineHeight: 1.5 }}>
            Passionate game programmer and designer with almost 5 years of Unity C# experience. I love working with people who share the same goal — to make the best game possible.
          </p>
          <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>
            Currently an Intermediate Unity Developer at Extend Games, where I shipped multiplayer features for Morning Moon Valley and core systems for Metal Valley. Before that, I built 11 games across Unity and Roblox Studio — solo projects, 48-hour jams, and a title that won a Nintendo Switch developer kit. I mentor interns and collaborate across front-end, back-end, and blockchain teams.
          </p>

          <AsciiRule text="strengths" />
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--rule)' }}>
            {['Fast-Learner', 'Detail-Oriented', 'Collaboration', 'Adaptability', 'Creativity', 'Management'].map((s, i) => (
              <div key={s} style={{ padding: '8px 14px', borderRight: i % 2 === 0 ? '1px solid var(--rule)' : 'none', borderTop: i > 1 ? '1px solid var(--rule)' : 'none', fontSize: 15 }}>
                <span className="hot">✦</span> {s}
              </div>
            ))}
          </div>

          <AsciiRule text="languages" />
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--rule)' }}>
            <div style={{ padding: '10px 14px', borderRight: '1px solid var(--rule)' }}>
              <div className="micro">Thai</div>
              <div style={{ marginTop: 4, color: 'var(--accent)', fontWeight: 700 }}>Native</div>
            </div>
            <div style={{ padding: '10px 14px' }}>
              <div className="micro">English</div>
              <div style={{ marginTop: 4 }}>Business writing</div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Skills grid */}
      <div style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--rule)' }}>
          <div className="micro">▸ skills / stack — primary tools at top</div>
          {!isMobile && <div className="micro">/about/skills.txt</div>}
        </div>

        <Reveal stagger style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)', borderBottom: '1px solid var(--rule)' }}>
          {SKILLS.map((s, i) => (
            <div key={s.group} style={{ padding: isMobile ? 14 : 18, borderRight: isMobile ? (i % 2 === 0 ? '1px solid var(--rule)' : 'none') : (i < SKILLS.length - 1 ? '1px solid var(--rule)' : 'none'), borderTop: isMobile && i > 1 ? '1px solid var(--rule)' : 'none', minHeight: isMobile ? 'auto' : 220, display: 'flex', flexDirection: 'column' }}>
              <div className="micro" style={{ color: 'var(--accent)' }}>● {s.group}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', fontSize: isMobile ? 14 : 16, lineHeight: 1.6 }}>
                {s.items.map((it, j) => (
                  <li key={it} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--rule)', padding: '4px 0' }}>
                    <span>{it}</span><span className="muted">{String(j + 1).padStart(2, '0')}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
