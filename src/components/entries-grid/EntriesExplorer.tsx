import { useEffect, useState } from 'preact/hooks'
import { Category } from '../../models/enums'
import type { EntryPreview } from '../../models/Entry'
import EntriesGrid from './EntriesGrid'
import ChipButton from '../ChipButton'
import { SEARCH_ENTRIES_EVENT } from '../../events'
import type { SearchResults } from '../search/SearchEntries'
import styles from './EntriesExplorer.module.scss'

const ALL_CATEGORIES = 'All'
const CATEGORIES = [
  ALL_CATEGORIES,
  Category.GameDev,
  Category.Shaders,
  Category.VisualEffects,
  Category.ComputeShaders,
]

interface EntriesExplorerProps {
  entries: EntryPreview[]
}

const EntriesExplorer = ({ entries }: EntriesExplorerProps) => {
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

  return (
    <>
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

      <EntriesGrid
        entries={filteredEntries}
        matchingTextsMap={searchResults.matchingTextsMap}
      />
    </>
  )
}

export default EntriesExplorer
