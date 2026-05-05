import { CSSProperties, ReactNode } from 'react'

interface Props {
  label?: string
  right?: string
  children: ReactNode
  padded?: boolean
  style?: CSSProperties
}

export function Frame({ label, right, children, padded = true, style = {} }: Props) {
  return (
    <div style={{ position: 'relative', border: '1px solid var(--rule)', background: 'var(--bg)', ...style }}>
      {(label || right) && (
        <div style={{
          position: 'absolute', top: -1, left: -1, right: -1,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '6px 10px',
          background: 'var(--bg)',
          borderBottom: '1px solid var(--rule)',
          fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--muted)',
        }}>
          <span>{label}</span>
          {right && <span>{right}</span>}
        </div>
      )}
      <div style={{ padding: padded ? 16 : 0, paddingTop: padded ? (label ? 38 : 16) : (label ? 26 : 0) }}>
        {children}
      </div>
    </div>
  )
}
