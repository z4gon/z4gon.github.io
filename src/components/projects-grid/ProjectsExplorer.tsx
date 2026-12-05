import { useState } from 'preact/hooks'
import { Category } from '../../models/enums'
import type { EntryPreview } from '../../models/Entry'
import SearchProjects from './SearchProjects'
import ProjectsGrid from './ProjectsGrid'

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
    projects,
    matchingTextsMap: {},
  })

  return (
    <>
      <SearchProjects projects={projects} onSearchResults={setSearchResults} />
      {CATEGORIES.map((category) => (
        <ProjectsGrid
          key={category}
          title={category}
          projects={searchResults.projects.filter(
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
