"use client"

import { useEffect, useState } from "react"
import { usePrefersReducedMotion } from "@/lib/use-in-view"

const CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
const MS_PER_CHAR = 32

const randomChar = () => CHARS[(Math.random() * CHARS.length) | 0]

// Re-types `text` each time `play` turns true. The real text stays available
// to screen readers while the visible copy scrambles.
export function HoverScramble({
  text,
  play,
  className = "",
}: {
  text: string
  play: boolean
  className?: string
}) {
  const [out, setOut] = useState(text)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!play || reduced) {
      setOut(text)
      return
    }
    const start = performance.now()
    let raf = 0
    const tick = () => {
      const n = (performance.now() - start) / MS_PER_CHAR
      if (n - 3 >= text.length) {
        setOut(text)
        return
      }
      let s = ""
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " " || i < n - 3) s += text[i]
        else if (i < n + 4) s += randomChar()
      }
      setOut(s)
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [play, text, reduced])

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
