// names of custom window events used to communicate between island components
export const SEARCH_ENTRIES_EVENT = 'search-entries'
export const OPEN_FULLSCREEN_IMAGE_EVENT = 'open-fullscreen-image'

export interface OpenFullscreenImageDetail {
  imagesUrls: string[]
  imageIndex: number
}
