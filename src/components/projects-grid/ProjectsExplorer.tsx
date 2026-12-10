import { useEffect, useState } from 'preact/hooks'
import { Category } from '../../models/enums'
import type { EntryPreview } from '../../models/Entry'
import ProjectsGrid from './ProjectsGrid'
import ChipButton from '../ChipButton'
import { SEARCH_ENTRIES_EVENT } from '../../events'
import type { SearchResults } from '../search/SearchEntries'
import styles from './ProjectsExplorer.module.scss'

const ALL_CATEGORIES = 'All'
const CATEGORIES = [
  ALL_CATEGORIES,
  Category.GameDev,
  Category.Shaders,
  Category.VisualEffects,
  Category.ComputeShaders,
]

interface ProjectsExplorerProps {
  projects: EntryPreview[]
}

const ProjectsExplorer = ({ projects }: ProjectsExplorerProps) => {
  const [searchResults, setSearchResults] = useState({
    entries: projects,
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

  const filteredProjects =
    category === ALL_CATEGORIES
      ? searchResults.entries
      : searchResults.entries.filter((project) => project.category === category)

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

      <ProjectsGrid
        projects={filteredProjects}
        matchingTextsMap={searchResults.matchingTextsMap}
      />
    </>
  )
}

export default ProjectsExplorer
