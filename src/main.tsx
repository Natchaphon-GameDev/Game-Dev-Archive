import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App'

const rootEl = document.getElementById('root')!

// Inject shell chrome (cursor, topbar, rails, statusbar) before React mounts
rootEl.insertAdjacentHTML('beforebegin', `
  <div id="cursor"><span class="cur-coords">0000,0000</span></div>

  <header class="topbar">
    <div class="brand">
      <span class="square"></span>
      <span>NATCHAPHON / archive</span>
    </div>
    <div class="crumb">
      <span>idx</span>
      <span>/</span>
      <b id="crumb-chapter">00 · index</b>
      <span style="margin-left:auto" class="muted">build 2026.05.05_a · v0.4.1</span>
    </div>
    <div class="clock">
      <span class="swatch"></span>
      <span>REC</span>
      <span class="blink">●</span>
      <span id="clock">00:00:00</span>
    </div>
  </header>

  <aside class="rail-l">
    <div class="rail-tick">PRUEK-DEV — 2019/2026</div>
    <div class="rail-tick">SECTION ⟶</div>
    <div class="rail-tick" style="color: var(--accent)">REC ●●●</div>
  </aside>

  <aside class="rail-r">
    <div class="rail-tick">PROG</div>
    <div id="rail-progress" style="width:6px;background:var(--accent);height:0%;transition:height .15s;"></div>
    <div class="rail-tick">↓ SCROLL</div>
  </aside>
`)

rootEl.insertAdjacentHTML('afterend', `
  <footer class="statusbar">
    <span>NATCHAPHON SIRISANGSAWANG / portfolio.html — utf-8 — mono</span>
    <span class="pill"><span class="dot"></span> ONLINE</span>
    <span>SCROLL <b id="status-pct">000%</b></span>
    <span>X<b id="status-x">0000</b> Y<b id="status-y">0000</b></span>
    <span>FPS <b id="status-fps">60</b></span>
  </footer>
`)

// Cursor + clock + scroll-progress — runs AFTER injection so getElementById finds the elements
;(function () {
  const cur = document.getElementById('cursor')!
  const coords = cur.querySelector<HTMLElement>('.cur-coords')!
  const sx = document.getElementById('status-x')
  const sy = document.getElementById('status-y')
  const sPct = document.getElementById('status-pct')
  const clk = document.getElementById('clock')
  const rail = document.getElementById('rail-progress')

  let mx = 0, my = 0, tx = 0, ty = 0, seen = false

  cur.style.opacity = '0'

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY
    if (!seen) { tx = mx; ty = my; seen = true; cur.style.opacity = '1' }
    const x = String(Math.round(e.pageX)).padStart(4, '0')
    const y = String(Math.round(e.pageY)).padStart(4, '0')
    coords.textContent = `${x},${y}`
    if (sx) sx.textContent = x
    if (sy) sy.textContent = y
  })

  document.documentElement.addEventListener('mouseleave', () => { cur.style.opacity = '0' })
  document.documentElement.addEventListener('mouseenter', () => { if (seen) cur.style.opacity = '1' })

  function loop() {
    tx += (mx - tx) * 0.35
    ty += (my - ty) * 0.35
    cur.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`
    requestAnimationFrame(loop)
  }
  loop()

  function tickClock() {
    const d = new Date()
    const p = (n: number) => String(n).padStart(2, '0')
    if (clk) clk.textContent = `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
  }
  tickClock()
  setInterval(tickClock, 1000)

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0
    if (sPct) sPct.textContent = String(pct).padStart(3, '0') + '%'
    if (rail) (rail as HTMLElement).style.height = pct + '%'
  }, { passive: true })
})()

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
