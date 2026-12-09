import { reference, getCollection, type CollectionEntry } from 'astro:content'
import { z } from 'astro/zod'
import { Category, DigitalStore, EntryType, Tag, Technology } from './enums'
import { type Author, getAuthor } from './Author'

export const entrySchema = z
  .object({
    type: z.enum(EntryType),
    visible: z.boolean().default(true),

    // overrides timestamp sorting, makes entry bubble up
    priority: z.number().default(0),

    date: z.string(),

    title: z.string(),
    subtitle: z.string().optional(),
    summary: z.string().optional(),

    author: reference('authors'),

    // prevent dead links when an entry id is renamed
    aliases: z.array(z.string()).optional(),

    category: z.enum(Category).optional(),
    technologies: z.array(z.enum(Technology)).default([]),
    tags: z.array(z.enum(Tag)).default([]),

    // singular: one preview thumbnail, as an image and/or a video
    thumbnail: z.object({
      imageUrl: z.string(),
      videoUrl: z.string().optional(),
    }),

    // social embeds (og:image, twitter:image)
    metaImageUrl: z.string(),

    gitHubUrl: z.url().optional(),
    externalLinks: z.record(z.string(), z.url()).optional(),

    // store name -> store page URL
    storeUrls: z.partialRecord(z.enum(DigitalStore), z.url()).optional(),

    carousel: z
      .object({
        imagesUrls: z.array(z.string()).default([]),
        videosUrls: z.array(z.string()).default([]),
      })
      .optional(),
  })
  // per-type requirements, all reported in a single pass
  .superRefine((entry, ctx) => {
    const addIssue = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message })

    if (entry.type === EntryType.BlogPost) {
      if (entry.summary === undefined) {
        addIssue('summary', 'blog posts must define a summary')
      }
    }

    if (entry.type === EntryType.Project) {
      if (entry.category === undefined) {
        addIssue('category', 'projects must define a category')
      }
      if (entry.thumbnail.videoUrl === undefined) {
        addIssue('thumbnail.videoUrl', 'projects must define a video thumbnail')
      }
    }
  })

export type RawEntry = CollectionEntry<'blog' | 'projects'>

export type EntryLinkData = {
  id: string
  type: EntryType
  title: string
}

export const entryUrl = (type: EntryType, id: string) =>
  `/${type === EntryType.Project ? 'project' : 'blog'}/${id}`

// swap the author reference with an actual resolved author property
export type EntryData = Omit<z.infer<typeof entrySchema>, 'author'> & {
  id: string
  body?: string
  author: Author
}

export type EntryPreview = Pick<
  EntryData,
  | 'id'
  | 'date'
  | 'title'
  | 'subtitle'
  | 'tags'
  | 'category'
  | 'technologies'
  | 'summary'
  | 'thumbnail'
  | 'author'
  | 'priority'
>

const withResolvedAuthor = async (entry: RawEntry) =>
  ({
    ...entry.data,
    id: entry.id,
    body: entry.body,
    author: await getAuthor(entry.data.author),
  }) satisfies EntryData

export const toEntryPreview = (entry: EntryData) => ({
  id: entry.id,
  date: entry.date,
  title: entry.title,
  subtitle: entry.subtitle,
  tags: entry.tags,
  category: entry.category,
  technologies: entry.technologies,
  author: entry.author,
  summary: entry.summary,
  thumbnail: entry.thumbnail,
  priority: entry.priority,
})

// priority asc, then date desc — shared by listings and prev/next navigation
const compareEntries = (
  a: { priority: number; date: string },
  b: { priority: number; date: string },
) => a.priority - b.priority || b.date.localeCompare(a.date)

export const getEntryPreviews = async (
  collection: 'blog' | 'projects',
): Promise<EntryPreview[]> => {
  const entries = await getCollection(collection, ({ data }) => data.visible)

  return Promise.all(
    entries.map(async (entry) =>
      toEntryPreview(await withResolvedAuthor(entry)),
    ),
  ).then((previews) => previews.sort(compareEntries))
}

export const toEntryData = (entry: RawEntry, author: Author): EntryData => ({
  id: entry.id,
  ...entry.data,
  author,
})

export const toStaticPathData = async (entries: RawEntry[]) => {
  const sorted = entries.toSorted((a, b) => compareEntries(a.data, b.data))
  const authors = await Promise.all(
    sorted.map((entry) => getAuthor(entry.data.author)),
  )

  const neighbor = (idx: number): EntryLinkData => {
    const { id, data } = sorted[idx]
    return { id, type: data.type, title: data.title }
  }

  // "next" = newer (earlier in the sorted list), "prev" = older
  return sorted.flatMap((entry, i) => {
    const ids = [entry.id, ...(entry.data.aliases ?? [])]

    return ids.map((id) => ({
      params: { id },
      props: {
        entry,
        author: authors[i],
        prev: i < sorted.length - 1 ? neighbor(i + 1) : undefined,
        next: i > 0 ? neighbor(i - 1) : undefined,
      },
    }))
  })
}
