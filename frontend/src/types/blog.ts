

export interface Blog {
  _id: string
  title: string
  slug: string
  tags: string[]
  excerpt: string
  category: string
  published: boolean
  createdAt: string
  image?: string
  readTime?: string
}