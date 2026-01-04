// src/pages/blog/[slug].tsx
import { getAllPosts } from "@/lib/content"
import Layout from "@/components/Layout"
import { Post } from "@/types/content"
import { marked } from "marked"

export async function getStaticPaths() {
  const posts = getAllPosts()

  return {
    paths: posts.map(post => ({
      params: {
        slug: post.slug.split("/")
      }
    })),
    fallback: false
  }
}

type Params = {
  slug: string[]
}

export async function getStaticProps({ params }: { params: Params }) {
  const slug = params.slug.join("/")
  const post = getAllPosts().find(p => p.slug === slug)

  if (!post) {
    return { notFound: true }
  }

  return {
    props: { post }
  }
}

export default function BlogPost({ post }: { post: Post }) {
  return (
    <Layout>
      <h1>{post.frontMatter.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: marked(post.content) }} />
    </Layout>
  )
}
