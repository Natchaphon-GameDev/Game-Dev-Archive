import { useEffect, useRef, useState } from 'react'

const FRAME_A = ['..XXXX..','X.O..O.X','X......X','X.XXXX.X','.X....X.','..X..X..']
const FRAME_B = ['..XXXX..','X.O..O.X','X......X','X.XXXX.X','.X....X.','X......X']

export function Mascot() {
  const [run, setRun] = useState(false)
  const last = useRef(0)
  const divRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId: number | null = null

    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      if (divRef.current) {
        divRef.current.style.transform = `translate3d(calc((100vw - 96px) * ${p}), 0, 0)`
      }
      const now = Date.now()
      if (now - last.current > 80) { setRun((r) => !r); last.current = now }
      rafId = null
    }

    function onScroll() {
      if (rafId === null) rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [])

  const grid = run ? FRAME_B : FRAME_A

  return (
    <div ref={divRef} style={{ position: 'fixed', bottom: 4, left: 46, zIndex: 110, pointerEvents: 'none', transform: 'translate3d(0, 0, 0)', willChange: 'transform' }}>
      <svg width="20" height="20" viewBox="0 0 8 8" shapeRendering="crispEdges">
        {grid.map((row, y) => row.split('').map((c, x) => {
          if (c === '.') return null
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c === 'O' ? 'var(--bg)' : 'var(--accent)'} />
        }))}
      </svg>
    </div>
  )
}
