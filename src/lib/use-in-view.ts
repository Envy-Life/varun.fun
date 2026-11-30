"use client"

import { RefObject, useEffect, useRef, useState } from "react"

// Visibility flag kept in a ref so animation loops can skip work offscreen
// without re-rendering.
export function useVisibleRef(target: RefObject<Element | null>) {
  const visible = useRef(true)

  useEffect(() => {
    const el = target.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      (entries) => {
        visible.current = entries[entries.length - 1].isIntersecting
      },
      { rootMargin: "200px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return visible
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return reduced
}
