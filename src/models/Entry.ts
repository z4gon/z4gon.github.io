import { reference, type CollectionEntry, getCollection } from 'astro:content'
import { z } from 'astro/zod'
import { Category, DigitalStore, EntryType, Tag, Technology } from './enums'
import { type Author, getAuthor } from './Author'
import { type ComparableEntry, getEntryComparator } from '../utils/entry'

export const entrySchema = z
  .object({
    type: z.enum(EntryType),
    visible: z.boolean().default(true),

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
        youtubeIds: z.array(z.string()).default([]),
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

// --------------- types

export type RawEntry = CollectionEntry<'blog' | 'projects'>

// prev/next navigation links between entries
export type EntryLinkData = {
  id: string
  type: EntryType
  title: string
}

// swap the author reference with an actual resolved author property
export type EntryData = Omit<z.infer<typeof entrySchema>, 'author'> & {
  id: string
  body?: string
  author: Author
}

export type EntryPreview = Pick<
  EntryData,
  | 'id'
  | 'type'
  | 'date'
  | 'title'
  | 'subtitle'
  | 'tags'
  | 'category'
  | 'technologies'
  | 'summary'
  | 'thumbnail'
  | 'author'
>

// -------------- entry previews

// swap the author reference with an actual resolved author property
const withResolvedAuthor = async (entry: RawEntry) =>
  ({
    ...entry.data,
    id: entry.id,
    body: entry.body,
    author: await getAuthor(entry.data.author),
  }) satisfies EntryData

const toEntryPreview = (entry: EntryData): EntryPreview => ({
  id: entry.id,
  type: entry.type,
  date: entry.date,
  title: entry.title,
  subtitle: entry.subtitle,
  tags: entry.tags,
  category: entry.category,
  technologies: entry.technologies,
  author: entry.author,
  summary: entry.summary,
  thumbnail: entry.thumbnail,
})

export const getEntryPreviews = async (
  collection: 'blog' | 'projects',
): Promise<EntryPreview[]> => {
  const entries = await getCollection(collection, ({ data }) => data.visible)
  const compareFunc = getEntryComparator(entries[0]?.data.type)

  return Promise.all(
    entries.map(async (entry) =>
      toEntryPreview(await withResolvedAuthor(entry)),
    ),
  ).then((previews) => previews.sort(compareFunc))
}

// ----------- static paths

export const toEntryData = (entry: RawEntry, author: Author): EntryData => ({
  id: entry.id,
  ...entry.data,
  author,
})

const toComparableEntry = (x: RawEntry): ComparableEntry => ({
  id: x.id,
  date: x.data.date,
})

export const toStaticPathData = async (entries: RawEntry[]) => {
  const compareFunc = getEntryComparator(entries[0]?.data.type)
  const sorted = entries.toSorted((a, b) =>
    compareFunc(toComparableEntry(a), toComparableEntry(b)),
  )
  const authors = await Promise.all(
    sorted.map((entry) => getAuthor(entry.data.author)),
  )

  const neighbor = (idx: number): EntryLinkData => {
    const { id, data } = sorted[idx]
    return { id, type: data.type, title: data.title }
  }

  // "next" = earlier in the listing order, "prev" = later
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
