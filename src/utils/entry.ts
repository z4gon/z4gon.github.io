import { EntryType } from '../models/enums'
import { FEATURED_PROJECTS } from '../site'

export const buildEntryUrl = (type: EntryType, id: string) =>
  `/${type === EntryType.Project ? 'project' : 'blog'}/${id}`

// --------- compare funcs

export type ComparableEntry = { id: string; date: string }

// date desc
export const compareEntryDates = (a: ComparableEntry, b: ComparableEntry) =>
  b.date.localeCompare(a.date)

// featured entries first (in listed order), then date desc
const FEATURED_IDX_MAP = new Map<string, number>(
  FEATURED_PROJECTS.map((id, index) => [id, index]),
)

const getFeaturedIdx = (x: ComparableEntry) =>
  FEATURED_IDX_MAP.get(x.id) ?? Number.MAX_SAFE_INTEGER

const compareProjects = (a: ComparableEntry, b: ComparableEntry) =>
  getFeaturedIdx(a) - getFeaturedIdx(b) || compareEntryDates(a, b)

// projects sort featured-first, everything else by date desc
export const getEntryComparator = (type?: EntryType) =>
  type === EntryType.Project ? compareProjects : compareEntryDates
