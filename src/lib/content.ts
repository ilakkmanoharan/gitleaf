// src/lib/content.ts

import { loadMarkdownPosts } from "./markdown"
import { Post } from "@/types/content"

/**
 * Returns all published posts, sorted by date (newest first)
 * This function is SERVER-ONLY by usage (called from getStaticProps / getStaticPaths)
 */
export function getAllPosts(): Post[] {
  return loadMarkdownPosts()
    .filter(post => {
      const { title, date, published } = post.frontMatter

      if (!title || !date) {
        throw new Error(`Invalid front-matter in post: ${post.slug}`)
      }

      return published !== false
    })
    .sort(
      (a, b) =>
        new Date(b.frontMatter.date).getTime() -
        new Date(a.frontMatter.date).getTime()
    )
}

/**
 * Groups posts by year and month for archive-style navigation
 * Structure:
 * {
 *   "2026": {
 *     "01": [Post, Post],
 *     "02": [Post]
 *   }
 * }
 */
export function groupPostsByYearMonth(posts: Post[]) {
  const archive: Record<string, Record<string, Post[]>> = {}

  for (const post of posts) {
    const date = new Date(post.frontMatter.date)

    const year = String(date.getFullYear())
    const month = String(date.getMonth() + 1).padStart(2, "0")

    if (!archive[year]) {
      archive[year] = {}
    }

    if (!archive[year][month]) {
      archive[year][month] = []
    }

    archive[year][month].push(post)
  }

  return archive
}
