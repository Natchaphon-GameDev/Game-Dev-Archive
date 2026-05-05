interface Props {
  items: string[]
  sep?: string
  speed?: number
}

export function Marquee({ items, sep = '✦', speed = 32 }: Props) {
  const text = items.join(`   ${sep}   `)
  return (
    <div style={{
      borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)',
      overflow: 'hidden', background: 'var(--ink)', color: 'var(--bg)',
      whiteSpace: 'nowrap', padding: '10px 0',
    }}>
      <div style={{
        display: 'inline-block',
        animation: `marq ${speed}s linear infinite`,
        fontFamily: 'var(--mono)', fontWeight: 700,
        letterSpacing: '0.16em', textTransform: 'uppercase', fontSize: 12,
      }}>
        <span style={{ paddingRight: 36 }}>{text}</span>
        <span style={{ paddingRight: 36 }}>{text}</span>
        <span style={{ paddingRight: 36 }}>{text}</span>
      </div>
    </div>
  )
}
