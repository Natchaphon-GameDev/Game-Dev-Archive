import { useEffect, useState } from 'react'
import { SFX } from '../../sfx'

const PD = [
  '█████.████.',
  '█...█.█...█',
  '█...█.█...█',
  '█████.████.',
  '█.....█...█',
  '█.....█...█',
  '█.....█...█',
  '█.....████.',
]

const BIOS = [
  'PRUEK-DEV SYS v0.4.1',
  'VRAM .......... OK',
  'AUDIO ......... OK',
  'LOADING 10 CARTRIDGES ... OK',
  'READY.',
]

type Stage = 'crt' | 'logo' | 'bios' | 'coin' | 'exit' | 'done'

export function BootSequence({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<Stage>('crt')
  const [scanW, setScanW] = useState(0)
  const [logoPop, setLogoPop] = useState(false)
  const [biosLines, setBiosLines] = useState<string[]>([])

  useEffect(() => {
    try { if (sessionStorage.getItem('pd_booted') === '1') { setStage('done'); onDone(); return } } catch (e) { /* sandboxed */ }

    document.body.style.overflow = 'hidden'

    let w = 0
    const bloom = setInterval(() => {
      w = Math.min(100, w + 3.5)
      setScanW(w)
      if (w >= 100) {
        clearInterval(bloom)
        setTimeout(() => {
          setStage('logo'); SFX.boot(); setLogoPop(true)
          setTimeout(() => {
            setStage('bios')
            let i = 0
            const bio = setInterval(() => {
              i++; setBiosLines(BIOS.slice(0, i))
              if (i >= BIOS.length) { clearInterval(bio); setTimeout(() => setStage('coin'), 400) }
            }, 100)
          }, 1400)
        }, 200)
      }
    }, 16)

    return () => { clearInterval(bloom); document.body.style.overflow = '' }
  }, [onDone])

  function pressStart() {
    SFX.coin(); setStage('exit')
    setTimeout(() => { try { sessionStorage.setItem('pd_booted', '1') } catch { /* sandboxed */ } setStage('done'); onDone() }, 600)
  }

  useEffect(() => {
    if (stage !== 'coin') return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') pressStart() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stage])

  if (stage === 'done') return null

  return (
    <div
      onClick={stage === 'coin' ? pressStart : undefined}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#000',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
        cursor: stage === 'coin' ? 'pointer' : 'default',
        animation: stage === 'exit' ? 'crt-collapse .6s forwards' : 'none',
      }}
    >
      <style>{`
        @keyframes crt-collapse {
          0%   { transform: scaleY(1);    filter: brightness(1); }
          30%  { transform: scaleY(1);    filter: brightness(3); }
          65%  { transform: scaleY(0.04); filter: brightness(6); }
          100% { transform: scaleY(0);    filter: brightness(0); opacity: 0; }
        }
        @keyframes logo-drop {
          0%   { transform: translateY(-60px) scale(1.3); opacity: 0; }
          55%  { transform: translateY(6px)   scale(0.97); opacity: 1; }
          75%  { transform: translateY(-3px)  scale(1.01); }
          100% { transform: translateY(0)     scale(1); opacity: 1; }
        }
        @keyframes glow-pulse {
          0%, 100% { text-shadow: 0 0 10px #FF6A00, 0 0 28px #FF6A0066; }
          50%       { text-shadow: 0 0 22px #FF6A00, 0 0 56px #FF6A00AA; }
        }
        @keyframes coin-blink { 50% { opacity: 0; } }
        @keyframes scanroll { from { background-position: 0 0; } to { background-position: 0 4px; } }
        @keyframes phosphor-in { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2, background: 'repeating-linear-gradient(0deg, transparent 0 2px, rgba(0,0,0,0.5) 2px 3px)', animation: 'scanroll 1.2s linear infinite' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1, background: 'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, #000 100%)' }} />

      {stage === 'crt' && (
        <div style={{ position: 'absolute', top: '50%', left: `${(100 - scanW) / 2}%`, width: `${scanW}%`, height: 3, background: '#fff', boxShadow: '0 0 18px 8px #fff, 0 0 48px 20px rgba(200,255,200,0.5)', transform: 'translateY(-50%)' }} />
      )}

      {(stage === 'logo' || stage === 'bios' || stage === 'coin') && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, position: 'relative', zIndex: 3, animation: logoPop ? 'logo-drop .55s cubic-bezier(.2,.8,.2,1) forwards' : 'none' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 22, lineHeight: 1, color: 'var(--accent, #FF6A00)', letterSpacing: '0.08em', animation: 'glow-pulse 2.2s ease-in-out infinite', whiteSpace: 'pre' }}>
            {PD.map((row, i) => <div key={i}>{row.replace(/\./g, ' ')}</div>)}
          </div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 11, color: '#FF6A00', letterSpacing: '0.06em', textAlign: 'center', lineHeight: 1.5 }}>
            PRUEK-DEV<br/><span style={{ fontSize: 9, color: '#7A9F77' }}>GAME ARCHIVE v0.4.1</span>
          </div>
          {(stage === 'bios' || stage === 'coin') && (
            <div style={{ fontFamily: 'var(--mono)', fontSize: 14, color: '#7ADF70', lineHeight: 1.55, textAlign: 'left', width: 260, animation: 'phosphor-in .3s ease' }}>
              {biosLines.map((l, i) => <div key={i}>{l}</div>)}
            </div>
          )}
          {stage === 'coin' && (
            <div style={{ textAlign: 'center', marginTop: 8 }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 12, color: '#FFEC2A', animation: 'coin-blink 1s steps(1) infinite', letterSpacing: '0.05em' }}>▶ PRESS START ◀</div>
              <div style={{ marginTop: 12, fontFamily: 'var(--mono)', fontSize: 14, color: '#4A7A48' }}>click · enter · space</div>
              <div style={{ marginTop: 6, fontFamily: 'var(--mono)', fontSize: 13, color: '#2A4A28' }}>10 cartridges · 1 player · 5 chapters</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
