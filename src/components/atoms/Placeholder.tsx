import { useEffect, useRef, useState } from 'react'

interface Props {
  label?: string
  ratio?: string
  meta?: string
  height?: string | number
  accent?: boolean
}

export function Placeholder({ label = 'screenshot', ratio = '16/9', meta = '', height, accent = false }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [dim, setDim] = useState({ w: 400, h: 225 })

  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver((es) => {
      const r = es[0]!.contentRect
      setDim({ w: Math.max(80, r.width), h: Math.max(60, r.height) })
    })
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const stripeColor = accent ? 'var(--accent)' : 'var(--ink)'
  const bg = accent ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : 'transparent'
  const patId = `p-${label.replace(/\s/g, '')}`

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: height ? undefined : ratio,
        height: height || undefined,
        border: '1px solid var(--rule)',
        background: 'var(--bg-2)',
        overflow: 'hidden',
      }}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${dim.w} ${dim.h}`} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <pattern id={patId} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="14" stroke={stripeColor} strokeOpacity="0.18" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={bg} />
        <rect width="100%" height="100%" fill={`url(#${patId})`} />
        <g stroke={stripeColor} strokeWidth="1" fill="none" opacity="0.55">
          <path d={`M0 8 L0 0 L8 0`} />
          <path d={`M${dim.w - 8} 0 L${dim.w} 0 L${dim.w} 8`} />
          <path d={`M0 ${dim.h - 8} L0 ${dim.h} L8 ${dim.h}`} />
          <path d={`M${dim.w - 8} ${dim.h} L${dim.w} ${dim.h} L${dim.w} ${dim.h - 8}`} />
        </g>
        <line x1="0" y1="0" x2={dim.w} y2={dim.h} stroke={stripeColor} strokeWidth="1" strokeOpacity="0.22" />
        <line x1={dim.w} y1="0" x2="0" y2={dim.h} stroke={stripeColor} strokeWidth="1" strokeOpacity="0.22" />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        padding: '10px 12px',
        fontFamily: 'var(--mono)',
        fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
        color: 'var(--muted)',
        pointerEvents: 'none',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <span>▢ {label}</span><span>{meta}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <span>drop: jpg / png / mp4 / webgl</span>
          <span>{ratio.replace('/', ':')}</span>
        </div>
      </div>
    </div>
  )
}
