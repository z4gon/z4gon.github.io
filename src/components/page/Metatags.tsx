import {
  siteDescription,
  siteFaviconUrl,
  siteMetaImageUrl,
  siteTitle,
} from '../../site'

// page-level overrides, falling back to site config
interface MetatagsProps {
  path: string
  title?: string
  metaDescription?: string
  metaImageUrl?: string
}

const Metatags = ({ path, ...siteOverrides }: MetatagsProps) => {
  const title = siteOverrides.title ?? siteTitle
  const metaDescription = siteOverrides.metaDescription ?? siteDescription
  const metaImageUrl = siteOverrides.metaImageUrl ?? siteMetaImageUrl

  const siteUrl = import.meta.env.SITE

  const url = new URL(path, siteUrl).toString()
  // base is ignored if the URL is already absolute
  const metaImageUrlFull = new URL(metaImageUrl, siteUrl).toString()

  return (
    <>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={metaDescription} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImageUrlFull} />

      {/* Twitter: format only, content falls back to og:* tags */}
      <meta name="twitter:card" content="summary_large_image" />

      <link rel="icon" href={siteFaviconUrl} />

      {/* https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls */}
      <link rel="canonical" href={url} />
    </>
  )
}

export default Metatags
