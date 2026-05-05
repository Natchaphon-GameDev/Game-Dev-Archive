import { useEffect } from 'react'

const ACCENTS = ['#FF4A1C', '#FF4A1C', '#3DB7E6', '#F2EC2A', '#8AAE6F', '#FF6FB1']

export function ChapterAccentShift({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return
    function onScroll() {
      const els = Array.from(document.querySelectorAll<HTMLElement>('section[data-screen-label]'))
      const y = window.scrollY + 200
      let idx = 0
      els.forEach((el, i) => { if (el.offsetTop <= y) idx = i })
      document.documentElement.style.setProperty('--accent', ACCENTS[idx] ?? ACCENTS[0]!)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [enabled])

  return null
}
