"use client"

import { useEffect, useRef } from "react"
import { vGrid, V_COLS, V_ROWS } from "@/lib/v-grid"
import { usePrefersReducedMotion, useVisibleRef } from "@/lib/use-in-view"

const TICK_MS = 60
const BUILD_MS = 1600
const DENSE = "@#%&$8"
const NOISE = "<>/\\|_-+*?!=[]"
const NAME_SHADOW = "2px 0 #ff5c7a, -2px 0 #64CCC5"

type Glitch = { row: number; height: number; offset: number; until: number }

const pick = (s: string) => s[(Math.random() * s.length) | 0]

// Layers: 0 ink, 1 cyan, 2 red. Matches grid values 1..3.
function render(
  p: number,
  seeds: number[],
  glitch: Glitch | null,
  cursor: { c: number; r: number } | null,
) {
  const layers: string[][] = [[], [], []]
  for (let r = 0; r < V_ROWS; r++) {
    const rows = [0, 1, 2].map(() => new Array<string>(V_COLS).fill(" "))
    const inGlitch = glitch && r >= glitch.row && r < glitch.row + glitch.height
    for (let c = 0; c < V_COLS; c++) {
      const i = r * V_COLS + c
      const type = vGrid[i]
      if (!type) continue
      const seed = seeds[i]
      if (p < seed * 0.8) continue
      let ch = DENSE[((seed * 997) | 0) % DENSE.length]
      if (p < seed * 0.8 + 0.25) ch = pick(NOISE)
      if (cursor) {
        const dx = c - cursor.c
        const dy = (r - cursor.r) * 2
        if (dx * dx + dy * dy < 14) ch = pick(NOISE)
      }
      const col = c + (inGlitch ? glitch.offset * (type === 1 ? 1 : 2) : 0)
      if (col < 0 || col >= V_COLS) continue
      rows[type - 1][col] = ch
    }
    for (let q = 0; q < 3; q++) layers[q].push(rows[q].join(""))
  }
  return layers.map((l) => l.join("\n"))
}

export function GlitchV({ nameId }: { nameId: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const ink = useRef<HTMLPreElement>(null)
  const cyan = useRef<HTMLPreElement>(null)
  const red = useRef<HTMLPreElement>(null)
  const cursor = useRef<{ c: number; r: number } | null>(null)
  const t0 = useRef(0)
  const visible = useVisibleRef(wrap)
  const reduced = usePrefersReducedMotion()

  // Layers are written straight to the <pre> nodes to avoid re-rendering
  // at ~16fps.
  useEffect(() => {
    const seeds = Array.from({ length: V_COLS * V_ROWS }, () => Math.random())
    const write = (layers: string[]) => {
      if (ink.current) ink.current.textContent = layers[0]
      if (cyan.current) cyan.current.textContent = layers[1]
      if (red.current) red.current.textContent = layers[2]
    }

    if (reduced) {
      write(render(Infinity, seeds, null, null))
      return
    }

    const name = document.getElementById(nameId)
    const setShadow = (on: boolean) => {
      if (name) name.style.textShadow = on ? NAME_SHADOW : ""
    }

    let raf = 0
    let last = 0
    let glitch: Glitch | null = null
    t0.current = performance.now()

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (t - last < TICK_MS) return
      last = t
      if (!visible.current) return
      if (!glitch && Math.random() < 0.05) {
        glitch = {
          row: (Math.random() * V_ROWS) | 0,
          height: 1 + ((Math.random() * 3) | 0),
          offset: Math.random() < 0.5 ? -2 : 2,
          until: t + 120 + Math.random() * 220,
        }
        setShadow(true)
      }
      if (glitch && t > glitch.until) {
        glitch = null
        setShadow(false)
      }
      write(render((t - t0.current) / BUILD_MS, seeds, glitch, cursor.current))
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      setShadow(false)
    }
  }, [nameId, reduced, visible])

  useEffect(() => {
    if (reduced) return
    const onMove = (e: MouseEvent) => {
      const b = wrap.current?.getBoundingClientRect()
      if (!b) return
      const clamp = (n: number) => Math.max(-1, Math.min(1, n))
      const nx = clamp((e.clientX - (b.left + b.width / 2)) / 500)
      const ny = clamp((e.clientY - (b.top + b.height / 2)) / 500)
      if (cyan.current)
        cyan.current.style.transform = `translate(${-nx * 5}px,${-ny * 3}px)`
      if (red.current)
        red.current.style.transform = `translate(${nx * 5}px,${ny * 3}px)`
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [reduced])

  return (
    <div
      ref={wrap}
      role="img"
      aria-label="Varun logo"
      className="relative min-w-[264px] min-h-[260px] cursor-crosshair select-none"
      onMouseMove={(e) => {
        if (reduced) return
        const b = e.currentTarget.getBoundingClientRect()
        cursor.current = {
          c: (e.clientX - b.left) / (b.width / V_COLS),
          r: (e.clientY - b.top) / (b.height / V_ROWS),
        }
      }}
      onMouseLeave={() => {
        cursor.current = null
      }}
      onClick={() => {
        if (!reduced) t0.current = performance.now()
      }}
    >
      <pre
        ref={red}
        aria-hidden="true"
        className="ascii text-glitch-red transition-transform duration-200 ease-out"
      />
      <pre
        ref={cyan}
        aria-hidden="true"
        className="ascii absolute inset-0 text-accent transition-transform duration-200 ease-out"
      />
      <pre
        ref={ink}
        aria-hidden="true"
        className="ascii absolute inset-0 text-gray-200"
      />
    </div>
  )
}
