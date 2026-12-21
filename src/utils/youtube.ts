export const buildYouTubeEmbedUrl = (videoId: string) =>
  `https://www.youtube-nocookie.com/embed/${videoId}`

export const YOUTUBE_IFRAME_PROPS = {
  title: 'YouTube video',
  loading: 'lazy',
  allow: 'encrypted-media; fullscreen',
  allowFullScreen: true,
  referrerPolicy: 'strict-origin-when-cross-origin',
} as const
