import { reference } from 'astro:content'
import { z } from 'astro/zod'
import Category from './enums/Category'
import DigitalStore from './enums/DigitalStore'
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

    // social embeds (og:image, twitter:image)
    metaImageUrl: z.string(),

    gitHubUrl: z.string().optional(),

    // store links
    storeUrls: z
      .array(
        z.object({
          url: z.string(),
          store: z.enum(DigitalStore),
        }),
      )
      .optional(),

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
      if (entry.author === undefined) {
        addIssue('author', 'blog posts must define an author')
      }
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
      if (
        entry.carousel === undefined ||
        (entry.carousel.imagesUrls.length === 0 &&
          entry.carousel.videosUrls.length === 0)
      ) {
        addIssue('carousel', 'projects must define a non-empty carousel')
      }
    }
  })

export type EntryData = z.infer<typeof entrySchema>
