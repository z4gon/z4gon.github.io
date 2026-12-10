import { useEffect, useState } from 'preact/hooks'
import type { EntryPreview } from '../../models/Entry'
import Button from '../Button'
import ProjectCard from './ProjectCard'
import { type MatchingTextsMap } from '../search/SearchEntries'
import styles from './ProjectsGrid.module.scss'

interface ProjectsGridProps {
  projects: EntryPreview[]
  matchingTextsMap?: MatchingTextsMap
  pageSize?: number
  useVideoThumbnails?: boolean
}

const PAGE_SIZE = 16

const ProjectsGrid = ({
  projects,
  matchingTextsMap,
  pageSize = PAGE_SIZE,
  useVideoThumbnails = true,
}: ProjectsGridProps) => {
  const [page, setPage] = useState(0)

  useEffect(() => {
    setPage(0)
  }, [projects])

  const hasNext = projects.length > (page + 1) * pageSize

  const loadMore = () => {
    if (!hasNext) {
      return
    }

    setPage((currentPage) => currentPage + 1)
  }

  if (projects.length === 0) {
    return null
  }

  const thumbnailsShowing = projects.slice(0, (page + 1) * pageSize)

  return (
    <div className={styles.gridWrapper}>
      <div className={styles.grid}>
        {thumbnailsShowing.map((project) => (
          <ProjectCard
            key={project.id}
            entry={project}
            matchingTexts={matchingTextsMap?.[project.id] ?? []}
            useVideoThumbnail={useVideoThumbnails}
          />
        ))}
      </div>

      {hasNext && (
        <div className={styles.actions}>
          <p>{`Showing ${thumbnailsShowing.length} of ${projects.length}`}</p>
          <Button onClick={() => loadMore()}>Show More</Button>
        </div>
      )}
    </div>
  )
}

export default ProjectsGrid
