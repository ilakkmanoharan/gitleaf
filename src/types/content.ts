export interface PostFrontMatter {
    title: string
    date: string
    summary: string
    tags?: string[]
    published?: boolean
  }
  
  export interface Post {
    slug: string
    content: string
    frontMatter: PostFrontMatter
  }
  
  export interface Card {
    title: string
    slug: string
    date: string
    summary: string
    tags?: string[]
  }
  