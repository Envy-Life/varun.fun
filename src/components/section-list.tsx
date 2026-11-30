import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ItemRow } from "@/components/item-row"
import { RevealSection, SectionHeading } from "@/components/reveal"

export type Item = {
  title: string
  href?: string
  role: string
  period?: string
  description: string
}

type SectionListProps = {
  title: string
  items: Item[]
  viewAllHref?: string
  viewAllText?: string
}

export function SectionList({
  title,
  items,
  viewAllHref,
  viewAllText,
}: SectionListProps) {
  return (
    <RevealSection className="mb-16">
      <SectionHeading title={title} count={items.length} />
      <div className="space-y-8">
        {items.map((item) => (
          <ItemRow key={item.title} item={item} />
        ))}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 mt-6 text-accent hover:underline group"
        >
          {viewAllText}{" "}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      )}
    </RevealSection>
  )
}
