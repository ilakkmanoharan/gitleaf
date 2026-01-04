// src/pages/index.tsx
import { getAllPosts, groupPostsByYearMonth } from "@/lib/content"
import { monthNumberToName } from "@/lib/date"
import Layout from "@/components/Layout"
import { Post } from "@/types/content"

export const getStaticProps = async () => {
  const posts = getAllPosts()
  const archive = groupPostsByYearMonth(posts)

  return {
    props: {
      archive
    }
  }
}

export default function HomePage({
  archive
}: {
  archive: Record<string, Record<string, Post[]>>
}) {
  return (
    <Layout>
      {/*<h1>Blog</h1>*/}

      {Object.entries(archive).map(([year, months]) => (
        <section key={year}>
          <h2>{year}</h2>

          {Object.entries(months).map(([month, posts]) => (
            <div key={month}>
              <h3>{monthNumberToName(month)}</h3>
              <ul>
                {posts.map(post => (
                  <li key={post.slug}>
                    <a href={`/blog/${post.slug}`}>
                      {post.frontMatter.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </Layout>
  )
}


