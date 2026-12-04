import type { ComponentChildren } from 'preact'
import type { EntryData } from '../../models/Entry'
import type { Author } from '../../models/Author'
import Avatar from '../Avatar'
import ExternalLink from '../link/ExternalLink'
import GitHubIcon from '../icons/GitHubIcon'
import StoreBadges from '../StoreBadges'
import TagsList from '../TagsList'
import TechnologyIcon from '../icons/TechnologyIcon'
import Bullet from '../Bullet'
import styles from './PortfolioEntry.module.scss'

const ISO_DATE_LENGTH = 10

interface PortfolioEntryProps {
  entry: EntryData
  // Resolved from the entry's `author` reference in the .astro page.
  author: Author
  // Must stay a named slot (`slot="carousel"`), not a prop: `client:load`
  // only hydrates components written directly in the .astro template.
  carousel?: ComponentChildren
  // The entry's rendered markdown body, passed as `<Content slot="markdownContent" />`.
  markdownContent?: ComponentChildren
}

const PortfolioEntry = ({
  entry,
  author,
  carousel,
  markdownContent,
}: PortfolioEntryProps) => {
  const { title, subtitle, date, technologies, tags, gitHubUrl, storeUrls } =
    entry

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
        <div className={styles.authorDateTags}>
          <Avatar username={author.id} pictureUrl={author.pictureUrl} small />
          <Bullet />
          <time dateTime={date} className={styles.date}>
            {date.slice(0, ISO_DATE_LENGTH)}
          </time>
          <Bullet hideOnSmallScreens />
          <div className={styles.tags}>
            <TagsList tags={tags} />
          </div>
        </div>
      </section>

      {/* Browse the entry's gallery images and videos. */}
      {carousel && <div className={styles.carousel}>{carousel}</div>}

      {/* Store badges and repo link for downloadable or purchasable entries. */}
      {(storeUrls || gitHubUrl) && (
        <section className={styles.storeBadgesSection}>
          <div className={styles.storeBadgesRow}>
            <StoreBadges
              storeUrls={storeUrls}
              extraLinks={
                gitHubUrl && (
                  <ExternalLink
                    href={gitHubUrl}
                    className={styles.githubBadge}
                    Icon={GitHubIcon}
                    iconPosition="start"
                  >
                    View on GitHub
                  </ExternalLink>
                )
              }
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

export default PortfolioEntry
