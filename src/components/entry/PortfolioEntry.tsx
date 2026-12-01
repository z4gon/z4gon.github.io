import type { EntryData } from '../../models/Entry'

interface PortfolioEntryProps {
  entry: EntryData
}

const PortfolioEntry = ({ entry }: PortfolioEntryProps) => {
  return (
    <article>
      <h1>{entry.title}</h1>
      {entry.summary !== undefined && <p>{entry.summary}</p>}
    </article>
  )
}

export default PortfolioEntry
