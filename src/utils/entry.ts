import { EntryType } from '../models/enums'
import type { EntryData, EntryPreview } from '../models/Entry'

export const buildEntryUrl = (type: EntryType, id: string) =>
  `/${type === EntryType.Project ? 'project' : 'blog'}/${id}`

// priority asc, then date desc — shared by listings and prev/next navigation
export const compareEntries = (
  a: { priority: number; date: string },
  b: { priority: number; date: string },
) => a.priority - b.priority || b.date.localeCompare(a.date)

export const toEntryPreview = (entry: EntryData): EntryPreview => ({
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
  priority: entry.priority,
})
