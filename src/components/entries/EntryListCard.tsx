import type { EntryPreview } from '../../models/Entry'
import { buildEntryUrl } from '../../utils/entry'
import Avatar from '../Avatar'
import Bullet from '../Bullet'
import Link from '../link/Link'
import TagsList from '../TagsList'
import TechnologyIcon from '../icons/TechnologyIcon'
import formatDate from '../../utils/formatDate'
import styles from './EntryListCard.module.scss'

interface EntryListCardProps {
  entry: EntryPreview
}

const EntryListCard = ({ entry }: EntryListCardProps) => {
  const {
    id,
    type,
    thumbnail,
    title,
    author,
    date,
    summary,
    tags,
    technologies,
  } = entry

  return (
    <Link href={buildEntryUrl(type, id)} className={styles.link}>
      <article className={styles.card}>
        <div className={styles.thumbnailContainer}>
          <img
            src={thumbnail.imageUrl}
            alt=""
            loading="lazy"
            className={styles.thumbnail}
          />
        </div>

        <div className={styles.information}>
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>

            {technologies.length > 0 && (
              <ul className={styles.technologies} aria-label="Technologies">
                {technologies.map((technology) => (
                  <li key={technology}>
                    <TechnologyIcon
                      technology={technology}
                      className={styles.technology}
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={styles.meta}>
            <Avatar username={author.id} pictureUrl={author.pictureUrl} small />
            <Bullet />
            <time dateTime={date} className={styles.date}>
              {formatDate(date)}
            </time>
          </div>

          {summary && <p className={styles.summary}>{summary}</p>}

          {tags.length > 0 && (
            <div className={styles.tags}>
              <TagsList tags={tags} />
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}

export default EntryListCard
