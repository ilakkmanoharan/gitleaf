import { Post, Card } from "@/types/content"

export function postToCard(post: Post): Card {
  return {
    title: post.frontMatter.title,
    slug: post.slug,
    date: post.frontMatter.date,
    summary: post.frontMatter.summary,
    tags: post.frontMatter.tags
  }
}
