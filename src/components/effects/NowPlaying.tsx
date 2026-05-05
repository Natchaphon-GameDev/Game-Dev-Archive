import { useEffect, useState } from 'react'
import { Game } from '../../data'

interface NowPlayingDetail extends Game { progress: number }

export function NowPlaying() {
  const [info, setInfo] = useState<NowPlayingDetail | null>(null)

  useEffect(() => {
    function on(e: Event) { setInfo((e as CustomEvent<NowPlayingDetail>).detail) }
    window.addEventListener('pd:nowplaying', on)
    return () => window.removeEventListener('pd:nowplaying', on)
  }, [])

  if (!info) return null
  return (
    <div className="now-playing">
      <span style={{ color: 'var(--accent)' }}>♫ NOW SHOWING</span>
      <span><b>{info.id} · {info.title}</b> <span className="now-playing-sub">— {info.subtitle}</span></span>
      <span style={{ opacity: 0.7 }}>{Math.round(info.progress * 100)}%</span>
    </div>
  )
}
