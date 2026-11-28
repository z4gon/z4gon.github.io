import { getCollection, reference } from 'astro:content'
import { z } from 'astro/zod'
import { type Author, getAuthor } from './Author'

// Frontmatter; collection ids come from file names.
// Markdown lives in the entry body, so no schema field is needed for it
export const blogPostSchema = z.object({
  title: z.string(),
  date: z.string(),
  visible: z.boolean().default(true),

  // Reference into the `authors` collection by username (the entry id)
  // https://docs.astro.build/en/guides/content-collections/#defining-collection-references
  author: reference('authors'),

  excerpt: z.string(),

  // hero
  heroImageUrl: z.string(),
  heroVideoUrl: z.string().optional(),
  heroImageCreditUrl: z.string(),
})

export interface BlogPostData {
  title: string
  date: string
  visible: boolean
  excerpt: string
  heroImageUrl: string
  heroVideoUrl?: string
  heroImageCreditUrl: string
  author: Author
}

export interface BlogPostPreview {
  id: string
  title: string
  date: string
  author: Author
  heroImageUrl: string
}

export const getBlogPostPreviews = async (): Promise<BlogPostPreview[]> => {
  const entries = await getCollection('blog')

  return Promise.all(
    entries
      .filter(({ data }) => data.visible)
      .map(async ({ id, data }) => ({
        id,
        title: data.title,
        author: await getAuthor(data.author),
        date: data.date,
        heroImageUrl: data.heroImageUrl,
      })),
  ).then((previews) => previews.sort((a, b) => b.date.localeCompare(a.date)))
}
