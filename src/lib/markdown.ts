// src/lib/markdown.ts

// src/lib/markdown.ts
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { Post } from "@/types/content"

const POSTS_DIR = path.join(process.cwd(), "content/posts")

export function loadMarkdownPosts(): Post[] {
  const categories = fs.readdirSync(POSTS_DIR)
  const posts: Post[] = []

  for (const category of categories) {
    const categoryDir = path.join(POSTS_DIR, category)
    if (!fs.statSync(categoryDir).isDirectory()) continue

    const files = fs.readdirSync(categoryDir)

    for (const file of files) {
      if (!file.endsWith(".md")) continue

      const baseSlug = file.replace(/\.md$/, "")
      const slug = `${category}/${baseSlug}` // ✅ FIX

      const fullPath = path.join(categoryDir, file)
      const raw = fs.readFileSync(fullPath, "utf-8")
      const { data, content } = matter(raw)

      posts.push({
        slug,
        content,
        frontMatter: {
          title: data.title ?? null,
          date: data.date ?? null,
          summary: data.summary ?? null,
          tags: data.tags ?? [],
          published: data.published ?? true,
        },
      })
    }
  }

  return posts
}


/*
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { Post } from "@/types/content"

const POSTS_DIR = path.join(process.cwd(), "content/posts")

export function loadMarkdownPosts(): Post[] {
  const categories = fs.readdirSync(POSTS_DIR)
  const posts: Post[] = []

  for (const category of categories) {
    const categoryDir = path.join(POSTS_DIR, category)
    if (!fs.statSync(categoryDir).isDirectory()) continue

    const files = fs.readdirSync(categoryDir)

    for (const file of files) {
      if (!file.endsWith(".md")) continue

      const slug = file.replace(/\.md$/, "")
      const fullPath = path.join(categoryDir, file)
      const raw = fs.readFileSync(fullPath, "utf-8")

      const { data, content } = matter(raw)

      posts.push({
        slug,
        content,
        frontMatter: {
          title: data.title ?? null,
          date: data.date ?? null,
          summary: data.summary ?? null,
          tags: data.tags ?? [],
          published: data.published ?? true,
        },
      })
    }
  }

  return posts
}

*/