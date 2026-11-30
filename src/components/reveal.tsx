"use client"

import { useEffect, useRef, useState } from "react"
import { HoverScramble } from "@/components/hover-scramble"

// Fades a section up the first time 8% of it is in view. The hidden state is
// only applied under html.js (set before paint), so no-JS visitors see content.
export function RevealSection({
  className = "",
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      data-reveal=""
      data-seen={seen ? "" : undefined}
      className={className}
    >
      {children}
    </section>
  )
}

export function SectionHeading({
  title,
  count,
}: {
  title: string
  count: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <h2
      className="text-2xl font-bold mb-6 flex items-center text-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className="text-accent mr-2 inline-block transition-transform duration-500 ease-reveal"
        style={{ transform: hovered ? "rotate(180deg)" : undefined }}
      >
        *
      </span>
      <HoverScramble text={title} play={hovered} />
      <span aria-hidden="true" className="section-leader">
        {"·".repeat(160)}
      </span>
      <span aria-hidden="true" className="text-sm font-normal text-gray-500">
        {String(count).padStart(2, "0")}
      </span>
    </h2>
  )
}
