// Keep in sync with src/styles/breakpoints.scss.
const DESKTOP_MEDIA_QUERY = '(min-width: 1250px)'
const MOBILE_MEDIA_QUERY = '(max-width: 700px)'

const matchesMediaQuery = (query: string) =>
  typeof window !== 'undefined' && window.matchMedia(query).matches

export const isDesktop = () => matchesMediaQuery(DESKTOP_MEDIA_QUERY)
export const isMobile = () => matchesMediaQuery(MOBILE_MEDIA_QUERY)
