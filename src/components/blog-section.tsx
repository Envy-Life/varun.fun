import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getPosts } from "@/lib/blog"
import { BlogRow } from "@/components/item-row"
import { RevealSection, SectionHeading } from "@/components/reveal"

const posts = getPosts()
  .sort(
    (a, b) =>
      new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime()
  )
  .slice(0, 4)

export function BlogSection() {
  return (
    <RevealSection className="mb-16">
      <SectionHeading title="blog" count={posts.length} />
      <div className="space-y-4">
        {posts.map((post) => (
          <BlogRow
            key={post.slug}
            href={`/blog/${post.slug}`}
            title={post.metadata.title.toLowerCase()}
            date={formatDate(post.metadata.date)}
          />
        ))}
      </div>
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 mt-6 text-accent hover:underline group"
      >
        all posts{" "}
        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Link>
    </RevealSection>
  )
}

function formatDate(dateString: string) {
  return new Date(dateString)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toLowerCase()
}
