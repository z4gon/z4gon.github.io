import { getEntry } from 'astro:content'
import { z } from 'astro/zod'

// Collection entry data; the entry id is the author's username
// (the value of blog posts' `author` field)
export const authorSchema = z.object({
  pictureUrl: z.string(),
})

export type Author = {
  id: string
} & z.infer<typeof authorSchema>

export type AuthorReference = { collection: 'authors'; id: string }

// Resolves a blog post's `author` reference into the author's entry data
// (plus the entry id, the author's username)
// https://docs.astro.build/en/guides/content-collections/#accessing-referenced-data
export const getAuthor = async (author: AuthorReference): Promise<Author> => {
  const entry = await getEntry(author)
  return { id: entry.id, ...entry.data }
}
