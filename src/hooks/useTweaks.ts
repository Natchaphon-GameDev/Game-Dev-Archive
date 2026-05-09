import { useState, useCallback } from 'react'

export interface Tweaks {
  theme: 'paper' | 'ink' | 'terminal'
  accent: string
  showGrid: boolean
  showCursor: boolean
  density: 'dense' | 'comfortable' | 'airy'
  monoFont: string
  displayFont: string
  scanlines: boolean
  accentShift: boolean
  sound: boolean
}

export const TWEAK_DEFAULTS: Tweaks = {
  theme: 'paper',
  accent: '#ff6a00',
  showGrid: true,
  showCursor: true,
  density: 'airy',
  monoFont: 'VT323',
  displayFont: 'Press Start 2P',
  scanlines: true,
  accentShift: false,
  sound: true,
}

export function useTweaks(defaults: Tweaks): [Tweaks, (key: keyof Tweaks, value: unknown) => void] {
  const [values, setValues] = useState<Tweaks>(defaults)

  const setTweak = useCallback((key: keyof Tweaks, value: unknown) => {
    setValues((prev) => ({ ...prev, [key]: value }))
  }, [])

  return [values, setTweak]
}
