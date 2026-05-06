import { useState } from 'react'
import { ChapterHeader } from '../atoms/ChapterHeader'
import { AsciiRule } from '../atoms/AsciiRule'
import { Frame } from '../atoms/Frame'
import { Reveal } from '../atoms/Reveal'
import { useIsMobile } from '../../hooks/useIsMobile'

const EMAIL = 'nsp.gamedev@gmail.com'

const LINKS: [string, string, string][] = [
  ['github',    'Natchaphon-GameDev',                             'https://github.com/Natchaphon-GameDev'],
  ['itch.io',   'natchaphondev.itch.io',                          'https://natchaphondev.itch.io/'],
  ['linkedin',  'natchaphon-sirisangsawang-pruek',                'https://www.linkedin.com/in/natchaphon-sirisangsawang-pruek/'],
  ['facebook',  'natchaphon.sirisangsawang',                      'https://www.facebook.com/natchaphon.sirisangsawang/'],
  ['instagram', '@pruek_ns',                                      'https://www.instagram.com/pruek_ns/'],
  ['website',   'natchaphon-gamedev.github.io',                   'https://natchaphon-gamedev.github.io/Portfolio/'],
]

export function Contact() {
  const [copied, setCopied] = useState(false)
  const isMobile = useIsMobile()

  function copyMail() {
    navigator.clipboard?.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  return (
    <section id="contact" data-screen-label="05 Contact" style={{ paddingTop: 4 }}>
      <ChapterHeader idx={5} title="CONTACT / HIRE" file="contact/index.txt" kicker="ch.05 / open to opportunities · 2026" />

      <Reveal style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: 0, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ padding: isMobile ? '20px 0' : 28, borderRight: isMobile ? 'none' : '1px solid var(--rule)', borderBottom: isMobile ? '1px solid var(--rule)' : 'none' }}>
          <div className="micro">/mail/primary</div>
          <div style={{ marginTop: 10, fontFamily: 'var(--display)', fontSize: isMobile ? 'clamp(20px, 6vw, 36px)' : 'clamp(20px, 3.4vw, 40px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, textTransform: 'uppercase' }}>
            mail me about<br/><span style={{ color: 'var(--accent)' }}>games, tools,</span><br/>tea, or terrible ideas.
          </div>
          <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button onClick={copyMail} className="badge solid" style={{ cursor: 'pointer', border: 0, padding: '8px 14px', fontSize: 12 }}>{copied ? '✓ copied' : '▢ copy email'}</button>
            <a href={`mailto:${EMAIL}`} className="badge" style={{ padding: '8px 14px', fontSize: 12 }}>{isMobile ? 'open mail ↗' : `${EMAIL} ↗`}</a>
          </div>

          <AsciiRule text="elsewhere" />
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0, border: '1px solid var(--rule)' }}>
            {LINKS.map(([k, v, url], i) => (
              <a href={url} target="_blank" rel="noopener noreferrer" key={k} style={{ padding: isMobile ? '10px 10px' : '12px 14px', borderRight: i % 2 === 0 ? '1px solid var(--rule)' : 'none', borderTop: i > 1 ? '1px solid var(--rule)' : 'none', display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'baseline', fontSize: 13, gap: isMobile ? 2 : 8, overflow: 'hidden' }}>
                <span className="micro" style={{ flexShrink: 0 }}>{k}</span>
                <span style={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: isMobile ? 12 : 13, maxWidth: '100%' }}>{v} ↗</span>
              </a>
            ))}
          </div>
        </div>

        <aside style={{ padding: isMobile ? '20px 0' : 28 }}>
          <Frame label="availability">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', rowGap: 10, fontSize: 15 }}>
              <span>full-time · mid-level dev</span><span style={{ color: 'var(--accent)' }}>● open</span>
              <span>contract / freelance</span><span style={{ color: 'var(--accent)' }}>● open</span>
              <span>jam collab</span><span style={{ color: 'var(--accent)' }}>● open</span>
              <span>relocation</span><span>● yes</span>
              <span>remote</span><span>● yes</span>
            </div>
          </Frame>
          <div style={{ height: 14 }} />
          <Frame label="objective">
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)' }}>
              To grow as a professional game developer and ship games that people love. Looking for teams where technical depth, creativity, and collaboration all matter.
            </p>
          </Frame>
        </aside>
      </Reveal>

      <div style={{ padding: isMobile ? '24px 0 40px' : '32px 0 56px', textAlign: 'center' }}>
        <div className="micro" style={{ marginBottom: 8 }}>end of archive</div>
        <pre className="ascii" style={{ display: 'inline-block', textAlign: 'left', fontSize: isMobile ? 10 : 11, overflowX: 'auto', maxWidth: '100%' }}>{`
   ┌──────────────────────────────────────┐
   │  NATCHAPHON SIRISANGSAWANG (PRUEK)  │
   │  thanks for scrolling all the way.  │
   │  press [↑] to play it again.        │
   └──────────────────────────────────────┘`}</pre>
      </div>
    </section>
  )
}
