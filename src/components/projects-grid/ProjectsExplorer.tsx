import { useEffect, useState } from 'preact/hooks'
import { Category } from '../../models/enums'
import type { EntryPreview } from '../../models/Entry'
import ProjectsGrid from './ProjectsGrid'
import { SEARCH_ENTRIES_EVENT } from '../../events'
import type { SearchResults } from '../search/SearchEntries'

const PAGE_SIZE = 8
const CATEGORIES = [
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

  // receive results from the navbar search island
  useEffect(() => {
    const onSearchResults = (e: Event) => {
      setSearchResults((e as CustomEvent<SearchResults>).detail)
    }

    window.addEventListener(SEARCH_ENTRIES_EVENT, onSearchResults)
    return () =>
      window.removeEventListener(SEARCH_ENTRIES_EVENT, onSearchResults)
  }, [])

  return (
    <>
      {CATEGORIES.map((category) => (
        <ProjectsGrid
          key={category}
          title={category}
          projects={searchResults.entries.filter(
            (project) => project.category === category,
          )}
          matchingTextsMap={searchResults.matchingTextsMap}
          pageSize={PAGE_SIZE}
        />
      ))}
    </>
  )
}

export default ProjectsExplorer
