import type { EntryPreview } from '../../models/Entry'
import Link from '../link/Link'
import styles from './ProjectCard.module.scss'

type ProjectCardProps = EntryPreview & {
  matchingTexts: string[]
}

const ProjectCard = ({
  id,
  thumbnail,
  title,
  technologies,
  matchingTexts,
}: ProjectCardProps) => {
  return (
    <Link href={`/project/${id}`} className={styles.link}>
      <article className={styles.card}>
        <div className={styles.thumbnailContainer}>
          <video autoPlay loop muted playsInline className={styles.thumbnail}>
            <source src={thumbnail.videoUrl} type="video/mp4" />
          </video>
        </div>

        {matchingTexts && matchingTexts.length > 0 && (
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
          {technologies && (
            // TODO: display more than one technology
            <img
              className={styles.technology}
              src={`/img/technologies/${technologies[0]}.png`}
              alt={technologies[0]}
            />
          )}
          <h2 className={styles.title}>{title}</h2>
        </div>
      </article>
    </Link>
  )
}

export default ProjectCard
