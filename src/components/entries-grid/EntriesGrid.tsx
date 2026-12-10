import { useEffect, useState } from 'preact/hooks'
import type { EntryPreview } from '../../models/Entry'
import Button from '../Button'
import EntryCard from './EntryCard'
import { type MatchingTextsMap } from '../search/SearchEntries'
import styles from './EntriesGrid.module.scss'

interface EntriesGridProps {
  entries: EntryPreview[]
  matchingTextsMap?: MatchingTextsMap
  pageSize?: number
  useVideoThumbnails?: boolean
}

const PAGE_SIZE = 16

const EntriesGrid = ({
  entries,
  matchingTextsMap,
  pageSize = PAGE_SIZE,
  useVideoThumbnails = true,
}: EntriesGridProps) => {
  const [page, setPage] = useState(0)

  useEffect(() => {
    setPage(0)
  }, [entries])

  const hasNext = entries.length > (page + 1) * pageSize

  const loadMore = () => {
    if (!hasNext) {
      return
    }

    setPage((currentPage) => currentPage + 1)
  }

  if (entries.length === 0) {
    return null
  }

  const thumbnailsShowing = entries.slice(0, (page + 1) * pageSize)

  return (
    <div className={styles.gridWrapper}>
      <div className={styles.grid}>
        {thumbnailsShowing.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            matchingTexts={matchingTextsMap?.[entry.id] ?? []}
            useVideoThumbnail={useVideoThumbnails}
          />
        ))}
      </div>

      {hasNext && (
        <div className={styles.actions}>
          <p>{`Showing ${thumbnailsShowing.length} of ${entries.length}`}</p>
          <Button onClick={() => loadMore()}>Show More</Button>
        </div>
      )}
    </div>
  )
}

export default EntriesGrid
