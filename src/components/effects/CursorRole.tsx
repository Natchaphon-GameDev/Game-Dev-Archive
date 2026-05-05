import { useEffect } from 'react'

const ROLES = ['intro', 'showroom', 'about', 'devlog', 'awards', 'contact']

export function CursorRole() {
  useEffect(() => {
    function onScroll() {
      const els = Array.from(document.querySelectorAll<HTMLElement>('section[data-screen-label]'))
      const y = window.scrollY + 200
      let idx = 0
      els.forEach((el, i) => { if (el.offsetTop <= y) idx = i })
      document.body.dataset.cursor = ROLES[idx] ?? 'intro'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return null
}
