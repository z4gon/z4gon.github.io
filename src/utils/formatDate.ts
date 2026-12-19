// Day number, abbreviated month word, year number, ordered by the browser locale.
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  timeZone: 'UTC',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

/**
 * formatDate("2026-12-07") // "7 Dec 2026" for en-GB, "7 dic 2026" for it-IT
 */
const formatDate = (date: string): string =>
  dateFormatter.format(new Date(date))

export default formatDate
