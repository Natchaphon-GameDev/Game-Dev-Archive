import { useEffect, useRef, CSSProperties, ReactNode, ElementType } from 'react'

interface Props {
  children: ReactNode
  stagger?: boolean
  as?: ElementType
  style?: CSSProperties
  className?: string
  id?: string
}

export function Reveal({ children, stagger = false, as: As = 'div', style, className = '', id }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { el.classList.add('in'); io.unobserve(el) } })
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const attr = stagger ? { 'data-reveal-stagger': '' } : { 'data-reveal': '' }
  return (
    <As ref={ref} className={className} style={style} id={id} {...attr}>
      {children}
    </As>
  )
}
