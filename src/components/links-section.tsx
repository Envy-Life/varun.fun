import Link from "next/link"
import { LifeFooter } from "@/components/life-footer"
import { RevealSection, SectionHeading } from "@/components/reveal"

const links = [
  { title: "email", href: "mailto:varun.nyl@gmail.com" },
  { title: "x.com", href: "https://x.com/0x3nvy" },
  { title: "github", href: "https://github.com/Envy-Life" },
  { title: "linkedin", href: "https://www.linkedin.com/in/0x3nvy/" },
  { title: "book a call", href: "https://cal.com/0x3nvy" },
]

export function LinksSection() {
  return (
    <RevealSection>
      <SectionHeading title="links" count={links.length} />
      <div className="flex flex-wrap gap-4 text-sm">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className="text-gray-400 hover:text-accent transition-colors duration-200"
          >
            {link.title}
          </Link>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-8 italic">
        portfolio inspired by <a href="https://nexxel.dev" className="hover:text-accent transition-colors duration-200" target="_blank" rel="noopener noreferrer">nexxel.dev</a>
      </p>
      <LifeFooter />
    </RevealSection>
  )
}
