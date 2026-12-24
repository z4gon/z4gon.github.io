import { useEffect, useState } from 'preact/hooks'
import { Category } from '../../models/enums'
import type { EntryPreview } from '../../models/Entry'
import PaginatedEntries, { EntriesLayout } from './PaginatedEntries'
import ChipButton from '../ChipButton'
import { SEARCH_ENTRIES_EVENT } from '../../events'
import type { SearchResults } from '../search/SearchEntries'
import styles from './EntriesExplorer.module.scss'

const ALL_CATEGORIES = 'All'
const PAGE_SIZE_BY_LAYOUT: Record<EntriesLayout, number> = {
  [EntriesLayout.Grid]: 16,
  [EntriesLayout.List]: 10,
}
const CATEGORIES = [
  ALL_CATEGORIES,
  Category.GameDev,
  Category.Shaders,
  Category.VisualEffects,
  Category.ComputeShaders,
]

interface EntriesExplorerProps {
  entries: EntryPreview[]
  layout?: EntriesLayout
}

const EntriesExplorer = ({
  entries,
  layout = EntriesLayout.Grid,
}: EntriesExplorerProps) => {
  const [searchResults, setSearchResults] = useState({
    entries,
    matchingTextsMap: {},
  })
  const [category, setCategory] = useState(ALL_CATEGORIES)

  // receive results from the navbar search island
  useEffect(() => {
    const onSearchResults = (e: Event) => {
      setSearchResults((e as CustomEvent<SearchResults>).detail)
    }

    window.addEventListener(SEARCH_ENTRIES_EVENT, onSearchResults)
    return () =>
      window.removeEventListener(SEARCH_ENTRIES_EVENT, onSearchResults)
  }, [])

  const filteredEntries =
    category === ALL_CATEGORIES
      ? searchResults.entries
      : searchResults.entries.filter((entry) => entry.category === category)

  const hasCategories = entries.some((entry) => entry.category !== undefined)

  return (
    <>
      {hasCategories && (
        <div className={styles.chipsRow} role="group" aria-label="Categories">
          {CATEGORIES.map((chipCategory) => (
            <ChipButton
              key={chipCategory}
              active={category === chipCategory}
              onClick={() => setCategory(chipCategory)}
            >
              {chipCategory}
            </ChipButton>
          ))}
        </div>
      )}

      <PaginatedEntries
        entries={filteredEntries}
        pageSize={PAGE_SIZE_BY_LAYOUT[layout]}
        layout={layout}
        matchingTextsMap={searchResults.matchingTextsMap}
      />
    </>
  )
}

export default EntriesExplorer
