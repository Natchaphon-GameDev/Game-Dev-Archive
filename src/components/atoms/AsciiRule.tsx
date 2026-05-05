interface Props { text: string }

export function AsciiRule({ text }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--muted)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
      <span style={{ flex: 1, height: 1, background: 'currentColor', opacity: 0.4 }} />
      <span>{text}</span>
      <span style={{ flex: 1, height: 1, background: 'currentColor', opacity: 0.4 }} />
    </div>
  )
}
