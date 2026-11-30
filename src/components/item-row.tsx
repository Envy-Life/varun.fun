"use client"

import { useState } from "react"
import Link from "next/link"
import { HoverScramble } from "@/components/hover-scramble"
import type { Item } from "@/components/section-list"

export function ItemRow({ item }: { item: Item }) {
  const [hovered, setHovered] = useState(false)
  const body = (
    <>
      <h3 className="text-xl font-semibold mb-1 text-white group-hover:text-accent transition-colors duration-200">
        <span
          aria-hidden="true"
          className="inline-block overflow-hidden whitespace-nowrap align-bottom text-accent transition-[width] duration-200 ease-in-out"
          style={{ width: hovered ? "1.4ch" : 0 }}
        >
          &gt;
        </span>
        <HoverScramble text={item.title} play={hovered} />
      </h3>
      <p className="text-sm text-gray-400 mb-2">
        {item.role} {item.period && `(${item.period})`}
      </p>
      <p className="text-gray-300">{item.description}</p>
    </>
  )

  return (
    <div
      className="group flex items-center gap-8"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {item.href ? (
        <Link href={item.href} target="_blank" className="flex-1 min-w-0">
          {body}
        </Link>
      ) : (
        <div className="flex-1 min-w-0">{body}</div>
      )}
    </div>
  )
}

export function BlogRow({
  href,
  title,
  date,
}: {
  href: string
  title: string
  date: string
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="flex justify-between items-center group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        href={href}
        className="text-gray-200 group-hover:text-accent transition-colors duration-200"
      >
        <HoverScramble text={title} play={hovered} />
      </Link>
      <span className="text-sm text-gray-400">{date}</span>
    </div>
  )
}
