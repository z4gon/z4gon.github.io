import { useEffect, useState } from 'preact/hooks'
import type { EntryPreview } from '../../models/Entry'
import Button from '../Button'
import ProjectCard from './ProjectCard'
import { type MatchingTextsMap } from './SearchProjects'
import styles from './ProjectsGrid.module.scss'

interface ProjectsGridProps {
  title?: string
  projects: EntryPreview[]
  matchingTextsMap?: MatchingTextsMap
  pageSize?: number
  pageJump?: number
}

const PAGE_SIZE = 16

const ProjectsGrid = ({
  title,
  projects,
  matchingTextsMap,
  pageSize = PAGE_SIZE,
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
      {title && (
        <div className={styles.titleWrapper}>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.projectCount}>{`${projects.length} project${
            projects.length > 1 ? 's' : ''
          }`}</span>
        </div>
      )}

      <div className={styles.grid}>
        {thumbnailsShowing.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
            matchingTexts={
              !!matchingTextsMap ? matchingTextsMap[project.id] : []
            }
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
