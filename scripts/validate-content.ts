// scripts/validate-content.ts

import { getAllPosts } from "@/lib/content"

getAllPosts().forEach(post => {
  const { slug, frontMatter } = post

  if (!frontMatter.title || !frontMatter.date) {
    throw new Error(`Invalid front-matter in post: ${slug}`)
  }
})

console.log("Content validated ✔")
