import type { EntryPreview } from '../../models/Entry'
import { buildEntryUrl } from '../../utils/entry'
import Link from '../link/Link'
import formatDate from '../../utils/formatDate'
import styles from './ProjectCard.module.scss'

type ProjectCardProps = {
  entry: EntryPreview
  matchingTexts: string[]
  useVideoThumbnail: boolean
}

const ProjectCard = ({
  entry,
  matchingTexts,
  useVideoThumbnail,
}: ProjectCardProps) => {
  const { id, type, thumbnail, title, technologies, date } = entry

  return (
    <Link href={buildEntryUrl(type, id)} className={styles.link}>
      <article className={styles.card}>
        <div className={styles.thumbnailContainer}>
          {useVideoThumbnail && thumbnail.videoUrl ? (
            <div className={styles.videoWrapper}>
              <video
                autoPlay
                loop
                muted
                playsInline
                className={styles.thumbnail}
              >
                <source src={thumbnail.videoUrl} type="video/mp4" />
              </video>
            </div>
          ) : (
            <div className={styles.imageWrapper}>
              <img
                src={thumbnail.imageUrl}
                alt=""
                loading="lazy"
                className={styles.image}
              />
            </div>
          )}
        </div>

        {matchingTexts.length > 0 && (
          <ul
            className={styles.matchingTexts}
            aria-label="Why this project matched your search"
          >
            {matchingTexts.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        )}

        <div className={styles.information}>
          <div className={styles.header}>
            {technologies.length > 0 && (
              <ul className={styles.technologies}>
                {technologies.map((technology) => (
                  <li key={technology}>
                    <img
                      className={styles.technology}
                      src={`/img/technologies/${technology}.png`}
                      alt={technology}
                    />
                  </li>
                ))}
              </ul>
            )}

            <h2 className={styles.title}>{title}</h2>
          </div>

          <time className={styles.date}>{formatDate(date)}</time>
        </div>
      </article>
    </Link>
  )
}

export default ProjectCard
