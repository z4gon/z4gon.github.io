import type { EntryPreview } from '../../models/Entry'
import Link from '../link/Link'
import formatDate from '../../utils/formatDate'
import styles from './ProjectCard.module.scss'

type ProjectCardProps = EntryPreview & {
  matchingTexts: string[]
}

const ProjectCard = ({
  id,
  thumbnail,
  title,
  technologies,
  date,
  matchingTexts,
}: ProjectCardProps) => {
  return (
    <Link href={`/project/${id}`} className={styles.link}>
      <article className={styles.card}>
        <div className={styles.thumbnailContainer}>
          <div className={styles.videoWrapper}>
            <video autoPlay loop muted playsInline className={styles.thumbnail}>
              <source src={thumbnail.videoUrl} type="video/mp4" />
            </video>
          </div>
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
