import { useEffect, useRef, CSSProperties, ReactNode } from 'react'

interface Props {
  children: ReactNode
  speed?: number
  style?: CSSProperties
}

export function Parallax({ children, speed = 1, style }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    function update() {
      const r = el!.getBoundingClientRect()
      const vh = window.innerHeight
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh))
      el!.style.setProperty('--p', String(p * speed))
      raf = 0
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [speed])

  return <div ref={ref} style={style}>{children}</div>
}
