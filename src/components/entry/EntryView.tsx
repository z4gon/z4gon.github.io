import type { ComponentChildren } from 'preact'
import { type EntryData, type EntryLinkData } from '../../models/Entry'
import Avatar from '../Avatar'
import EntryNav from './EntryNav'
import LinkBadges, { type StoreLinkData, type LinkData } from '../LinkBadges'
import TagsList from '../TagsList'
import TechnologyIcon from '../icons/TechnologyIcon'
import { DigitalStore } from '../../models/enums'
import Bullet from '../Bullet'
import formatDate from '../../utils/formatDate'
import classNames from '../../utils/classNames'
import styles from './EntryView.module.scss'

interface EntryViewProps {
  entry: EntryData
  // Must stay a named slot (`slot="carousel"`), not a prop: `client:load`
  // only hydrates components written directly in the .astro template.
  carousel?: ComponentChildren
  outline?: ComponentChildren
  // The entry's rendered markdown body, passed as `<Content slot="markdownContent" />`.
  markdownContent?: ComponentChildren
  prev?: EntryLinkData
  next?: EntryLinkData
}

const buildStoreLinks = (
  storeUrls: Partial<Record<DigitalStore, string>>,
): StoreLinkData[] =>
  Object.values(DigitalStore)
    .map((store) => ({ store, url: storeUrls[store] }))
    .filter((link): link is StoreLinkData => link.url !== undefined)

const buildExternalLinks = (
  externalLinks: Record<string, string>,
): LinkData[] =>
  Object.entries(externalLinks).map(([label, url]) => ({ label, url }))

const EntryView = ({
  entry,
  prev,
  next,
  carousel,
  outline,
  markdownContent,
}: EntryViewProps) => {
  const {
    title,
    subtitle,
    date,
    technologies,
    tags,
    storeUrls = {},
    gitHubUrl,
    externalLinks = {},
  } = entry
  const hasCarousel = Boolean(entry.carousel)
  const hasStores = Object.values(storeUrls).some(Boolean)
  const hasLinks = Boolean(gitHubUrl) || Object.keys(externalLinks).length > 0

  return (
    <>
      {outline}
      <article className={styles.details}>
        {/* Entry title, subtitle, author, technology, tags, and date. */}
        <section className={styles.header}>
          <EntryNav prev={prev} next={next} />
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
            <Avatar
              username={entry.author.id}
              pictureUrl={entry.author.pictureUrl}
              small
            />
            <Bullet />
            <time dateTime={date} className={styles.date}>
              {formatDate(date)}
            </time>
          </div>
        </section>

        {/* Rendered based on the entry data, not the slot: Astro passes named
          slots as truthy elements even when their content didn't render. */}
        {hasCarousel && <div className={styles.carousel}>{carousel}</div>}

        {/* Store badges, repo link, and external links. */}
        {(hasStores || hasLinks) && (
          <section className={styles.linkBadgesSection}>
            <div
              className={classNames(
                styles.linkBadgesRow,
                !hasCarousel && styles.linkBadgesRowLeftAligned,
              )}
            >
              <LinkBadges
                gitHubUrl={gitHubUrl}
                storeLinks={buildStoreLinks(storeUrls)}
                externalLinks={buildExternalLinks(externalLinks)}
              />
            </div>
          </section>
        )}

        {markdownContent && (
          <div className={styles.markdownContent}>{markdownContent}</div>
        )}

        <EntryNav prev={prev} next={next} showTitles />
      </article>
    </>
  )
}

export default EntryView
