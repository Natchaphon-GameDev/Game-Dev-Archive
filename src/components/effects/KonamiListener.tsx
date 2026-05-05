import { useEffect, useRef } from 'react'

const TARGET = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

export function KonamiListener({ onUnlock }: { onUnlock: () => void }) {
  const seq = useRef<string[]>([])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      seq.current.push(e.key)
      if (seq.current.length > TARGET.length) seq.current.shift()
      if (TARGET.every((k, i) => seq.current[i]?.toLowerCase() === k.toLowerCase())) {
        onUnlock()
        window.dispatchEvent(new CustomEvent('pd:konami'))
        seq.current = []
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onUnlock])

  return null
}
