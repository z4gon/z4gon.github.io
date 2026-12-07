import type { ComponentChildren } from 'preact'
import type { EntryData } from '../../models/Entry'
import type { Author } from '../../models/Author'
import Avatar from '../Avatar'
import ExternalLink, {
  type IconComponent,
  type IconPosition,
} from '../link/ExternalLink'
import GitHubIcon from '../icons/GitHubIcon'
import ExternalLinkIcon from '../icons/ExternalLinkIcon'
import StoreBadges from '../StoreBadges'
import TagsList from '../TagsList'
import TechnologyIcon from '../icons/TechnologyIcon'
import Bullet from '../Bullet'
import styles from './EntryView.module.scss'

const ISO_DATE_LENGTH = 10

interface EntryViewProps {
  entry: EntryData
  // Resolved from the entry's `author` reference in the .astro page.
  author: Author
  // Must stay a named slot (`slot="carousel"`), not a prop: `client:load`
  // only hydrates components written directly in the .astro template.
  carousel?: ComponentChildren
  // The entry's rendered markdown body, passed as `<Content slot="markdownContent" />`.
  markdownContent?: ComponentChildren
}

type LinkData = {
  url: string
  label: string
  icon: IconComponent
  iconPosition: IconPosition
}

const buildExternalLinks = ({
  gitHubUrl,
  externalLinks,
}: EntryData): LinkData[] => {
  const result: LinkData[] = []

  if (gitHubUrl) {
    result.push({
      label: 'View on GitHub',
      url: gitHubUrl,
      icon: GitHubIcon,
      iconPosition: 'start',
    })
  }

  for (const [label, url] of Object.entries(externalLinks ?? {})) {
    result.push({
      label,
      url,
      icon: ExternalLinkIcon,
      iconPosition: 'end',
    })
  }

  return result
}

const EntryView = ({
  entry,
  author,
  carousel,
  markdownContent,
}: EntryViewProps) => {
  const { title, subtitle, date, technologies, tags, storeUrls } = entry
  const externalLinks = buildExternalLinks(entry)
  const hasStores = Object.values(storeUrls ?? {}).some(Boolean)

  return (
    <article className={styles.details}>
      {/* Entry title, subtitle, author, technology, tags, and date. */}
      <section className={styles.header}>
        <div className={styles.information}>
          <h1 className={styles.title}>
            {title}
            {technologies.map((technology) => (
              <TechnologyIcon key={technology} technology={technology} />
            ))}
          </h1>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </div>
        <div className={styles.tags}>
          <TagsList tags={tags} />
        </div>
        <div className={styles.authorDate}>
          <Avatar username={author.id} pictureUrl={author.pictureUrl} small />
          <Bullet />
          <time dateTime={date} className={styles.date}>
            {date.slice(0, ISO_DATE_LENGTH)}
          </time>
        </div>
      </section>

      {/* Browse the entry's gallery images and videos. */}
      {carousel && <div className={styles.carousel}>{carousel}</div>}

      {/* Store badges and external links (can include link to repo). */}
      {(hasStores || externalLinks.length > 0) && (
        <section className={styles.storeBadgesSection}>
          <div className={styles.storeBadgesRow}>
            <StoreBadges
              storeUrls={storeUrls}
              extraLinks={externalLinks.map((link) => (
                <ExternalLink
                  key={link.url}
                  href={link.url}
                  className={styles.externalLinkBadge}
                  Icon={link.icon}
                  iconPosition={link.iconPosition}
                >
                  {link.label}
                </ExternalLink>
              ))}
            />
          </div>
        </section>
      )}

      {markdownContent && (
        <div className={styles.markdownContent}>{markdownContent}</div>
      )}
    </article>
  )
}

export default EntryView
