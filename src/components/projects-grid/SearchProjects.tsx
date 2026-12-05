import { useState } from 'preact/hooks'
import type { EntryPreview } from '../../models/Entry'
import SearchIcon from '../icons/SearchIcon'
import styles from './SearchProjects.module.scss'

const MAX_MATCHING_TEXT_ITEMS = 2
const MATCHING_TEXT_MAX_LENGTH = 30

const getSearchableValues = (project: EntryPreview): string[] =>
  [
    project.title,
    project.subtitle,
    project.category,
    ...(project.technologies ? project.technologies : []),
    ...project.tags,
    project.summary,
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
  projects: EntryPreview[]
  matchingTextsMap: MatchingTextsMap
}

interface SearchProjectsProps {
  projects: EntryPreview[]
  onSearchResults: (results: SearchResults) => void
}

const SearchProjects = ({ projects, onSearchResults }: SearchProjectsProps) => {
  const [searchInput, setSearchInput] = useState('')
  const [searchResults, setSearchResults] = useState({
    projects,
    matchingTextsMap: {},
  })
  const hasSearchQuery = searchInput.trim().length > 0

  const calculateSearchResults = (input: string) => {
    const query = input.trim().toLowerCase()
    const matchingTextsMap: MatchingTextsMap = {}
    const filteredProjects: EntryPreview[] = query
      ? (projects.flatMap((project) => {
          const matchingValues = getSearchableValues(project).filter((value) =>
            value.toLowerCase().includes(query),
          )
          const matchingTexts = buildMatchingTexts(matchingValues, query)

          if (matchingValues.length > 0) {
            matchingTextsMap[project.id] = matchingTexts
            return [project]
          }

          return []
        }) satisfies EntryPreview[])
      : projects

    const newSearchResults = { projects: filteredProjects, matchingTextsMap }

    setSearchResults(newSearchResults)
    onSearchResults(newSearchResults)
  }

  const onSearchInputChange = (searchInput: string) => {
    setSearchInput(searchInput)
    calculateSearchResults(searchInput)
  }

  return (
    <div className={styles.filters}>
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Search for projects"
          onInput={(e) => onSearchInputChange(e.currentTarget.value)}
        />
        <SearchIcon />
      </div>
      <span className={styles.message}>
        {hasSearchQuery
          ? `${searchResults.projects.length} matching projects`
          : `${searchResults.projects.length} total projects`}
      </span>
    </div>
  )
}

export default SearchProjects
