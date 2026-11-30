"use client"

import { useEffect, useRef, useState } from "react"
import { usePrefersReducedMotion, useVisibleRef } from "@/lib/use-in-view"

const ROWS = 12
const TICK_MS = 130


// Conway's game of life on a torus. Survivors are 2, newborns 1.
function step(cells: Uint8Array, cols: number) {
  const next = new Uint8Array(cols * ROWS)
  let pop = 0
  let survivors = ""
  let born = ""
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < cols; c++) {
      let n = 0
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++)
          if (
            (dr || dc) &&
            cells[((r + dr + ROWS) % ROWS) * cols + ((c + dc + cols) % cols)]
          )
            n++
      const i = r * cols + c
      const v = cells[i] ? (n === 2 || n === 3 ? 2 : 0) : n === 3 ? 1 : 0
      next[i] = v
      if (v) pop++
      survivors += v === 2 ? "o" : " "
      born += v === 1 ? "*" : " "
    }
    if (r < ROWS - 1) {
      survivors += "\n"
      born += "\n"
    }
  }
  return { next, pop, survivors, born }
}

export function LifeFooter() {
  const outer = useRef<HTMLDivElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const probe = useRef<HTMLSpanElement>(null)
  const seedAt = useRef<((c: number, r: number) => void) | null>(null)
  const visible = useVisibleRef(box)
  const reduced = usePrefersReducedMotion()
  const [cols, setCols] = useState<number | null>(null)
  const [frame, setFrame] = useState({ survivors: "", born: "" })

  useEffect(() => {
    const el = outer.current
    const ch = probe.current
    if (!el || !ch) return
    // Fill the content column exactly, using the real glyph width.
    const ro = new ResizeObserver(() =>
      setCols(Math.floor(el.clientWidth / (ch.getBoundingClientRect().width / 10))),
    )
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!cols) return
    let cells = new Uint8Array(cols * ROWS)
    for (let i = 0; i < cells.length; i++) cells[i] = Math.random() < 0.22 ? 1 : 0
    let gen = 0

    const tick = () => {
      const { next, pop, survivors, born } = step(cells, cols)
      cells = next
      gen++
      if (pop < cols * 0.6 || gen % 90 === 0) {
        const c0 = (Math.random() * cols) | 0
        const r0 = (Math.random() * ROWS) | 0
        for (let k = 0; k < 40; k++) {
          const r = (r0 + ((Math.random() * 6) | 0)) % ROWS
          const c = (c0 + ((Math.random() * 14) | 0)) % cols
          cells[r * cols + c] = 1
        }
      }
      setFrame({ survivors, born })
    }

    tick()
    if (reduced) return

    seedAt.current = (c, r) => {
      for (let dr = -1; dr <= 1; dr++)
        for (let dc = -1; dc <= 1; dc++)
          if (Math.random() < 0.6)
            cells[((r + dr + ROWS) % ROWS) * cols + ((c + dc + cols) % cols)] = 1
    }
    const iv = setInterval(() => {
      if (visible.current) tick()
    }, TICK_MS)
    return () => {
      clearInterval(iv)
      seedAt.current = null
    }
  }, [cols, reduced, visible])

  return (
    <div ref={outer} className="relative mt-14 select-none">
      <span ref={probe} aria-hidden="true" className="ascii absolute invisible">
        {"o".repeat(10)}
      </span>
      <div
        ref={box}
        aria-hidden="true"
        className="relative w-fit min-h-[144px] cursor-crosshair"
        onMouseMove={(e) => {
          if (!seedAt.current || !cols) return
          const b = e.currentTarget.getBoundingClientRect()
          seedAt.current(
            ((e.clientX - b.left) / (b.width / cols)) | 0,
            ((e.clientY - b.top) / (b.height / ROWS)) | 0,
          )
        }}
      >
        <pre className="ascii leading-[12px] text-gray-700">{frame.survivors}</pre>
        <pre className="ascii leading-[12px] absolute inset-0 text-accent">
          {frame.born}
        </pre>
      </div>
      <p className="mt-2 text-[11px] leading-[14px] text-gray-600 not-italic">
        conway&apos;s game of life
      </p>
    </div>
  )
}
