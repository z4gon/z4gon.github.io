import type { EntryPreview } from '../../models/Entry'
import SearchIcon from '../icons/SearchIcon'
import { SEARCH_ENTRIES_EVENT } from '../../events'
import styles from './SearchEntries.module.scss'

const MAX_MATCHING_TEXT_ITEMS = 2
const MATCHING_TEXT_MAX_LENGTH = 30

// values an entry matches against when searching
const getSearchableValues = (entry: EntryPreview): string[] =>
  [
    entry.title,
    entry.subtitle,
    entry.category,
    ...(entry.technologies ? entry.technologies : []),
    ...entry.tags,
    entry.summary,
  ].filter((x): x is string => !!x)

const buildMatchingTexts = (values: string[], query: string) =>
  values.slice(0, MAX_MATCHING_TEXT_ITEMS).map((value) => {
    if (value.length <= MATCHING_TEXT_MAX_LENGTH) {
      return value
    }

    const start = value.toLowerCase().indexOf(query)
    const end = Math.min(value.length, start + MATCHING_TEXT_MAX_LENGTH)
    const hint = value.slice(start, end).trim()

    return `${start > 0 ? '…' : ''}${hint}${end < value.length ? '…' : ''}`
  })

export type MatchingTextsMap<EntryId extends string = string> = Record<
  EntryId,
  string[]
>

export interface SearchResults {
  entries: EntryPreview[]
  matchingTextsMap: MatchingTextsMap
  hasQuery: boolean
}

interface SearchEntriesProps {
  entries: EntryPreview[]
}

const SearchEntries = ({ entries }: SearchEntriesProps) => {
  const calculateSearchResults = (input: string) => {
    const query = input.trim().toLowerCase()
    const matchingTextsMap: MatchingTextsMap = {}
    const filteredEntries: EntryPreview[] = query
      ? (entries.flatMap((entry) => {
          const matchingValues = getSearchableValues(entry).filter((value) =>
            value.toLowerCase().includes(query),
          )
          const matchingTexts = buildMatchingTexts(matchingValues, query)

          if (matchingValues.length > 0) {
            matchingTextsMap[entry.id] = matchingTexts
            return [entry]
          }

          return []
        }) satisfies EntryPreview[])
      : entries

    const newSearchResults = {
      entries: filteredEntries,
      matchingTextsMap,
      hasQuery: query.length > 0,
    }

    // publish to the entry listing islands
    window.dispatchEvent(
      new CustomEvent(SEARCH_ENTRIES_EVENT, { detail: newSearchResults }),
    )
  }

  return (
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Search"
        onInput={(e) => calculateSearchResults(e.currentTarget.value)}
      />
      <SearchIcon />
    </div>
  )
}

export default SearchEntries
