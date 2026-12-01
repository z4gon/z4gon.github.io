import { reference } from 'astro:content'
import { z } from 'astro/zod'
import Category from './enums/Category'
import EntryType from './enums/EntryType'
import Tag from './enums/Tag'
import Technology from './enums/Technology'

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

    author: reference('authors').optional(),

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

    carousel: z
      .object({
        imagesUrls: z.array(z.string()).default([]),
        videosUrls: z.array(z.string()).default([]),
      })
      .optional(),
  })
  // blog posts require an author
  .refine(
    (entry) => entry.type !== EntryType.BlogPost || entry.author !== undefined,
    { message: 'blog posts must define an author' },
  )
  // blog posts require a summary
  .refine(
    (entry) => entry.type !== EntryType.BlogPost || entry.summary !== undefined,
    { message: 'blog posts must define a summary' },
  )
  // projects require a category
  .refine(
    (entry) => entry.type !== EntryType.Project || entry.category !== undefined,
    { message: 'projects must define a category' },
  )
  // projects require a video thumbnail
  .refine(
    (entry) =>
      entry.type !== EntryType.Project ||
      entry.thumbnail.videoUrl !== undefined,
    { message: 'projects must define a video thumbnail' },
  )
  // projects require a carousel
  .refine(
    (entry) =>
      entry.type !== EntryType.Project ||
      (entry.carousel !== undefined &&
        (entry.carousel.imagesUrls.length > 0 ||
          entry.carousel.videosUrls.length > 0)),
    { message: 'projects must define a non-empty carousel' },
  )

export type EntryData = z.infer<typeof entrySchema>
