import { useEffect, useRef, useState } from 'react'
import { GAMES, Game } from '../../data'
import { SFX } from '../../sfx'
import { ChapterHeader } from '../atoms/ChapterHeader'
import { Placeholder } from '../atoms/Placeholder'
import { AsciiRule } from '../atoms/AsciiRule'
import { Frame } from '../atoms/Frame'
import { useIsMobile } from '../../hooks/useIsMobile'

function GameCard({ game, idx, onOpen, total, isActive }: { game: Game; idx: number; onOpen: (g: Game) => void; total: number; isActive: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [drag, setDrag] = useState(false)
  const [hover, setHover] = useState(false)
  const isMobile = useIsMobile()

  function onMove(e: React.MouseEvent) {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2
    setRot({ x: -(e.clientY - cy) / r.height * 14, y: (e.clientX - cx) / r.width * 18 })
  }

  const baseRotY = isActive ? 0 : (idx % 2 === 0 ? -8 : 8)
  const baseLift = isActive ? -18 : 0
  const baseScale = isActive ? 1.0 : 0.94

  return (
    <article
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setRot({ x: 0, y: 0 }) }}
      onMouseDown={() => setDrag(true)}
      onMouseUp={() => setDrag(false)}
      onMouseMove={(e) => drag && onMove(e)}
      style={{ flex: `0 0 ${isMobile ? '88vw' : '78vw'}`, maxWidth: isMobile ? 380 : 760, borderRight: '1px solid var(--rule)', padding: isMobile ? '16px 14px' : '20px 28px', background: 'var(--bg)', position: 'relative', cursor: drag ? 'grabbing' : 'grab', display: 'flex', flexDirection: 'column', perspective: 1400, transition: 'background .35s', ...(isActive ? { boxShadow: 'inset 0 0 0 1px var(--accent)' } : {}) }}
    >
      <div style={{ transform: `translateY(${baseLift}px) rotateY(${baseRotY + rot.y / 3}deg) rotateX(${rot.x / 3}deg) scale(${baseScale})`, transformStyle: 'preserve-3d', transition: drag ? 'none' : 'transform .5s cubic-bezier(.2,.8,.2,1)', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div className="micro" style={{ color: 'var(--accent)' }}>● {game.id} <span className="muted"> / {String(idx + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}</span></div>
          <div className="micro">{game.year}</div>
        </div>
        <div style={{ marginTop: 6, fontFamily: 'var(--display)', fontWeight: 400, fontSize: isMobile ? 22 : 28, lineHeight: 1.1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>{game.title}</div>
        <div className="muted" style={{ marginTop: 6, fontSize: isMobile ? 14 : 16 }}>{game.subtitle}</div>

        <div style={{ marginTop: 14, position: 'relative' }}>
          <div style={{ position: 'absolute', inset: -6, background: 'var(--ink)', zIndex: 0, transform: 'translate(6px, 6px)' }} />
          <div style={{ position: 'relative', zIndex: 1, border: '2px solid var(--ink)', background: 'var(--bg)' }}>
            <a href={game.playUrl ?? '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'block', position: 'relative' }} title={`Play ${game.title} on itch.io`}>
              {game.image ? (
                <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', border: hover || isActive ? '1px solid var(--accent)' : 'none' }}>
                  <img src={`${import.meta.env.BASE_URL}${game.image}`} alt={game.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', imageRendering: 'auto' }} />
                </div>
              ) : (
                <Placeholder label={`${game.slug} · key_art`} meta={`build ${game.build}`} accent={hover || isActive} ratio="16/9" />
              )}
              <div style={{ position: 'absolute', top: 8, right: 8, background: 'var(--ink)', color: 'var(--bg)', fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.06em', padding: '3px 7px', opacity: hover || isActive ? 1 : 0, transition: 'opacity .2s' }}>▶ PLAY ↗</div>
            </a>
            <div style={{ borderTop: '2px solid var(--ink)', padding: '6px 10px', background: isActive ? 'var(--accent)' : 'var(--ink)', color: isActive ? '#fff' : 'var(--bg)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--display)', fontSize: 10, letterSpacing: '0.05em', transition: 'background .35s' }}>
              <span>▰▰▰ {game.id}</span><span>{game.engine}</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12, fontSize: isMobile ? 14 : 16, lineHeight: 1.45 }}>{game.blurb}</div>

        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid var(--rule)' }}>
          {([['engine', game.engine], ['lang', game.language], ['role', game.role], ['course', game.course], ['team', `${game.teamSize} dev${game.teamSize > 1 ? 's' : ''}`], ['dur', game.duration]] as [string, string][]).map(([k, v], i) => (
            <div key={k} style={{ padding: '7px 10px', borderRight: i % 2 === 0 ? '1px solid var(--rule)' : 'none', borderTop: i > 1 ? '1px solid var(--rule)' : 'none', fontSize: isMobile ? 13 : 14 }}>
              <div className="muted" style={{ textTransform: 'uppercase' }}>{k}</div>
              <div style={{ color: 'var(--ink)', marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{game.tags.map((t) => <span key={t} className="badge" style={{ fontSize: isMobile ? 12 : undefined }}>#{t}</span>)}</div>
          <button onClick={() => { SFX.open(); window.dispatchEvent(new CustomEvent('pd:open')); onOpen(game) }} onMouseEnter={() => SFX.select()} className="badge solid" style={{ cursor: 'pointer', border: 0, padding: '6px 12px', fontSize: isMobile ? 12 : 14, whiteSpace: 'nowrap' }}>▸ details</button>
        </div>

        <div className="filename" style={{ marginTop: 12, justifyContent: 'space-between', display: 'flex', fontSize: 12 }}>
          <span>commit <b>{game.commit}</b> · build <b>{game.build}</b></span>
          {!isMobile && <span>{game.stills} stills · {game.fps} fps</span>}
        </div>
      </div>
      {!isMobile && <div style={{ position: 'absolute', top: 14, right: 22, fontFamily: 'var(--mono)', fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase', color: hover ? 'var(--accent)' : 'var(--muted)' }}>✥ drag · hover</div>}
    </article>
  )
}

export function GameDetail({ game, onClose }: { game: Game; onClose: () => void }) {
  const isMobile = useIsMobile()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div style={{ position: 'fixed', top: 40, left: 0, right: 0, bottom: 0, zIndex: 200, background: 'var(--bg)', display: 'grid', gridTemplateRows: '40px 1fr 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', padding: '0 14px', borderBottom: '1px solid var(--rule)' }}>
        <div className="micro">▸ <b style={{ color: 'var(--ink)' }}>{game.id} · {game.title}</b></div>
        <button onClick={onClose} className="badge solid" style={{ border: 0, cursor: 'pointer' }}>✕ {isMobile ? '' : 'close · esc'}</button>
      </div>

      <div style={{ overflow: 'auto', padding: isMobile ? '16px 12px' : '20px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.4fr 1fr', gap: isMobile ? 20 : 24 }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: isMobile ? 28 : 44, fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.05, textTransform: 'uppercase' }}>{game.title}</h2>
            <div className="muted" style={{ marginTop: 8 }}>{game.subtitle} · {game.year}</div>
            <div style={{ marginTop: 18 }}>
              {game.image ? (
                <img src={`${import.meta.env.BASE_URL}${game.image}`} alt={game.title} style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block', border: '1px solid var(--accent)' }} />
              ) : (
                <Placeholder label={`${game.slug} · webgl_build.html`} meta="▶ playable demo · click to focus" ratio="16/9" accent />
              )}
            </div>
            {!isMobile && (
              <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                {[1, 2, 3].map((i) => <Placeholder key={i} label={`still_0${i}.jpg`} meta="" ratio="4/3" />)}
              </div>
            )}
            <p style={{ marginTop: 18, fontSize: isMobile ? 15 : 17, lineHeight: 1.5 }}>{game.blurb}</p>
            <AsciiRule text="design pillars" />
            <ol style={{ marginTop: 12, paddingLeft: 20, fontSize: isMobile ? 14 : 16, lineHeight: 1.6 }}>
              {game.pillars.map((p, i) => <li key={i} style={{ marginBottom: 4 }}><span className="muted" style={{ marginRight: 8 }}>0{i + 1}</span>{p}</li>)}
            </ol>
          </div>

          <aside>
            <Frame label="manifest" right={game.commit}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: isMobile ? 13 : 15 }}>
                <tbody>
                  {([['id', game.id], ['slug', game.slug], ['year', game.year], ['engine', game.engine], ['language', game.language], ['role', game.role], ['team', `${game.teamSize} dev${game.teamSize > 1 ? 's' : ''}`], ['duration', game.duration], ['build', game.build]] as [string,string][]).map(([k, v]) => (
                    <tr key={k} style={{ borderTop: '1px solid var(--rule)' }}>
                      <td className="muted" style={{ padding: '5px 8px', textTransform: 'uppercase', letterSpacing: '0.05em', width: isMobile ? 80 : 110 }}>{k}</td>
                      <td style={{ padding: '5px 8px' }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Frame>
            <div style={{ height: 12 }} />
            <Frame label="tags"><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{game.tags.map((t) => <span key={t} className="badge">#{t}</span>)}</div></Frame>
            <div style={{ height: 12 }} />
            <Frame label="links">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                {game.playUrl && <a href={game.playUrl} target="_blank" rel="noopener noreferrer" className="badge solid">▶ play / download ↗</a>}
                <a href="#" className="badge">↗ source (private)</a>
              </div>
            </Frame>
          </aside>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--rule)', display: 'grid', gridTemplateColumns: isMobile ? '1fr auto' : '1fr auto auto', alignItems: 'center', padding: '0 14px', fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>
        <span>{isMobile ? 'tap ✕ to close' : 'esc to close · ←/→ navigate'}</span>
        <span>{game.id}</span>
        {!isMobile && <span style={{ paddingLeft: 16 }}>{game.title}</span>}
      </div>
    </div>
  )
}

export function Showroom({ open, setOpen }: { open: Game | null; setOpen: (g: Game | null) => void }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const jumperRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const ambientNumRef = useRef<HTMLDivElement>(null)
  const scrollPctRef = useRef<HTMLSpanElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const isMobile = useIsMobile()

  const targetX = useRef(0)
  const currentX = useRef(0)
  const lastActive = useRef(0)
  const progressRef = useRef(0)

  useEffect(() => {
    let rafId: number
    function animate() {
      currentX.current += (targetX.current - currentX.current) * 0.12
      if (railRef.current) railRef.current.style.transform = `translate3d(${currentX.current}px, 0, 0)`
      const p = progressRef.current
      if (progressBarRef.current) progressBarRef.current.style.width = `${p * 100}%`
      if (ambientNumRef.current) ambientNumRef.current.style.transform = `translateX(${(0.5 - p) * 30}vw)`
      if (scrollPctRef.current) scrollPctRef.current.textContent = Math.round(p * 100).toString().padStart(3, '0') + '%'
      if (hintRef.current) hintRef.current.style.display = p > 0.001 && p < 0.99 ? '' : 'none'
      rafId = requestAnimationFrame(animate)
    }
    rafId = requestAnimationFrame(animate)

    function onScroll() {
      const outer = outerRef.current, rail = railRef.current
      if (!outer || !rail) return
      const rect = outer.getBoundingClientRect()
      const vh = window.innerHeight
      const total = outer.offsetHeight - vh
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      const p = total > 0 ? scrolled / total : 0
      const dx = Math.max(0, rail.scrollWidth - rail.parentElement!.clientWidth)

      targetX.current = -p * dx
      progressRef.current = p

      const newActive = Math.min(GAMES.length - 1, Math.floor(p * GAMES.length + 0.001))

      if (newActive !== lastActive.current) {
        lastActive.current = newActive
        setActive(newActive)
      }
      window.dispatchEvent(new CustomEvent('pd:nowplaying', { detail: { ...GAMES[newActive], progress: p } }))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Auto-scroll the jumper strip to keep active button in view on mobile
  useEffect(() => {
    if (!isMobile || !jumperRef.current) return
    const btn = jumperRef.current.children[active] as HTMLElement | undefined
    if (btn) btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [active, isMobile])

  useEffect(() => {
    if (!open) return
    const currentOpen = open
    function onKey(e: KeyboardEvent) {
      const i = GAMES.findIndex((g) => g.id === currentOpen.id)
      if (e.key === 'ArrowRight') { SFX.select(); setOpen(GAMES[(i + 1) % GAMES.length]!) }
      if (e.key === 'ArrowLeft')  { SFX.select(); setOpen(GAMES[(i - 1 + GAMES.length) % GAMES.length]!) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  function jumpTo(i: number) {
    const outer = outerRef.current
    if (!outer) return
    const total = outer.offsetHeight - window.innerHeight
    window.scrollTo({ top: outer.offsetTop + (i / Math.max(1, GAMES.length - 1)) * total, behavior: 'smooth' })
  }

  const outerHeight = `${GAMES.length * 90 + 100}vh`
  const currentGame = GAMES[active]!

  return (
    <section id="showroom" data-screen-label="01 Showroom" style={{ paddingTop: 4 }}>
      <ChapterHeader idx={1} title="GAME SHOWROOM" file="showroom/01_main.html" kicker="ch.01 / scroll-locked horizontal · 10 entries" />
      <div className="micro" style={{ padding: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
        <span>{isMobile ? '▸ scroll down — cards slide across' : '▸ keep scrolling vertically — the rail will slide horizontally · click ▸open for full case study'}</span>
        <span>{String(active + 1).padStart(2, '0')} / {String(GAMES.length).padStart(2, '0')}</span>
      </div>

      <div ref={outerRef} style={{ position: 'relative', height: outerHeight, borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ position: 'sticky', top: 40, height: 'calc(100vh - 66px)', overflow: 'hidden', background: 'var(--bg)' }}>
          {/* ambient backdrop */}
          <div aria-hidden style={{ position: 'absolute', inset: 0, zIndex: 0, display: 'grid', gridTemplateRows: '1fr auto', pointerEvents: 'none' }}>
            <div ref={ambientNumRef} style={{ fontFamily: 'var(--display)', fontSize: isMobile ? 'min(38vh, 60vw)' : 'min(46vh, 38vw)', color: 'color-mix(in srgb, var(--ink) 6%, transparent)', alignSelf: 'center', justifySelf: 'center', userSelect: 'none', letterSpacing: '-0.04em' }}>{String(active + 1).padStart(2, '0')}</div>
            <div className="micro" style={{ padding: isMobile ? '8px 10px' : '10px 22px', borderTop: '1px solid var(--rule)', display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
              <span>▸ <b style={{ color: 'var(--ink)' }}>{currentGame.id} · {currentGame.title}</b></span>
              {!isMobile && <span>engine <b style={{ color: 'var(--ink)' }}>{currentGame.engine}</b></span>}
              {!isMobile && <span>year <b style={{ color: 'var(--ink)' }}>{currentGame.year}</b></span>}
              <span>scroll <b ref={scrollPctRef} style={{ color: 'var(--accent)' }}>000%</b></span>
            </div>
          </div>

          {/* horizontal rail */}
          <div style={{ position: 'absolute', inset: 0, top: 0, bottom: 56, overflow: 'hidden', zIndex: 1 }}>
            <div ref={railRef} style={{ display: 'flex', height: '100%', willChange: 'transform' }}>
              <div style={{ flex: `0 0 ${isMobile ? 8 : 32}px` }} />
              {GAMES.map((g, i) => <GameCard key={g.id} game={g} idx={i} total={GAMES.length} onOpen={setOpen} isActive={i === active} />)}
              <div style={{ flex: `0 0 ${isMobile ? 8 : 32}px` }} />
            </div>
          </div>

          {/* progress bar + jumper */}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, background: 'var(--bg)', borderTop: '1px solid var(--rule)', display: 'grid', gridTemplateRows: '4px 1fr', zIndex: 2 }}>
            <div style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--rule)' }}>
              <div ref={progressBarRef} style={{ height: '100%', width: '0%', background: 'var(--accent)' }} />
            </div>
            {isMobile ? (
              /* Scrollable pill strip on mobile */
              <div ref={jumperRef} style={{ display: 'flex', overflowX: 'auto', gap: 0, WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none' } as React.CSSProperties}>
                {GAMES.map((g, i) => (
                  <button key={g.id} onClick={() => jumpTo(i)} style={{ background: i === active ? 'var(--ink)' : 'var(--bg)', color: i === active ? 'var(--bg)' : 'var(--muted)', border: 'none', borderRight: '1px solid var(--rule)', padding: '0 12px', fontFamily: 'var(--mono)', fontSize: 13, letterSpacing: '0.04em', textTransform: 'uppercase', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {g.id}
                  </button>
                ))}
              </div>
            ) : (
              /* Full grid on desktop */
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${GAMES.length}, 1fr)` }}>
                {GAMES.map((g, i) => (
                  <button key={g.id} onClick={() => jumpTo(i)} style={{ background: i === active ? 'var(--ink)' : 'var(--bg)', color: i === active ? 'var(--bg)' : 'var(--ink)', border: 'none', borderRight: i < GAMES.length - 1 ? '1px solid var(--rule)' : 'none', padding: '0 8px', fontFamily: 'var(--mono)', fontSize: 14, letterSpacing: '0.04em', textTransform: 'uppercase', cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className={i === active ? '' : 'muted'}>{g.id}</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{g.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div aria-hidden style={{ position: 'absolute', left: 0, top: 0, bottom: 56, width: 24, zIndex: 3, background: 'linear-gradient(to right, var(--bg), transparent)' }} />
          <div aria-hidden style={{ position: 'absolute', right: 0, top: 0, bottom: 56, width: 24, zIndex: 3, background: 'linear-gradient(to left, var(--bg), transparent)' }} />
          {!isMobile && <div ref={hintRef} className="micro" style={{ display: 'none', position: 'absolute', top: 14, right: 16, padding: '6px 8px', border: '1px solid var(--rule)', background: 'var(--bg)', zIndex: 4 }}>↓ scroll = → travel</div>}
        </div>
      </div>

      {open && <GameDetail game={open} onClose={() => { SFX.close(); setOpen(null) }} />}
    </section>
  )
}
