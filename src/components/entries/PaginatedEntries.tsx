import { Fragment } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import type { EntryPreview } from '../../models/Entry'
import Button from '../Button'
import EntryGridCard from './EntryGridCard'
import EntryListCard from './EntryListCard'
import { type MatchingTextsMap } from '../search/SearchEntries'
import classNames from '../../utils/classNames'
import styles from './PaginatedEntries.module.scss'

export enum EntriesLayout {
  Grid = 'grid',
  List = 'list',
}

interface PaginatedEntriesProps {
  entries: EntryPreview[]
  pageSize: number
  layout: EntriesLayout
  matchingTextsMap?: MatchingTextsMap
}

const PaginatedEntries = ({
  entries,
  pageSize,
  layout,
  matchingTextsMap,
}: PaginatedEntriesProps) => {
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

  const entriesShowing = entries.slice(0, (page + 1) * pageSize)

  return (
    <div className={styles.wrapper}>
      <div
        className={classNames(styles.entries, {
          [styles.grid]: layout === EntriesLayout.Grid,
          [styles.list]: layout === EntriesLayout.List,
        })}
      >
        {entriesShowing.map((entry) => (
          <Fragment key={entry.id}>
            {layout === EntriesLayout.Grid ? (
              <EntryGridCard
                entry={entry}
                matchingTexts={matchingTextsMap?.[entry.id] ?? []}
              />
            ) : (
              <EntryListCard entry={entry} />
            )}
          </Fragment>
        ))}
      </div>

      {hasNext && (
        <div className={styles.actions}>
          <p>{`Showing ${entriesShowing.length} of ${entries.length}`}</p>
          <Button onClick={() => loadMore()}>Show More</Button>
        </div>
      )}
    </div>
  )
}

export default PaginatedEntries
