import type { ComponentChildren } from 'preact'
import type { ProjectData } from '../../models/Project'
import { DigitalStore } from '../../models/enums'
import DateTag from '../DateTag'
import ExternalLink from '../link/ExternalLink'
import GitHubIcon from '../icons/GitHubIcon'
import ProjectDetailsSection from '../project-details/ProjectDetailsSection'
import StoreLinks from '../project-details/StoreLinks'
import TagsList from '../project-details/TagsList'
import YouTubeEmbed from '../project-details/YouTubeEmbed'
import styles from './Project.module.scss'

interface ProjectProps {
  project: ProjectData
  // Passed as a named slot (`slot="carousel"`) so the carousel keeps its
  // `client:load` island; Astro forwards named slots as props.
  carousel?: ComponentChildren
  children: ComponentChildren
  hasMarkdownContent: boolean
}

const Project = ({
  project,
  carousel,
  children,
  hasMarkdownContent,
}: ProjectProps) => {
  const {
    title,
    subtitle,
    date,
    details,
    heroImageUrl,
    heroVideoUrl,
    youtubeVideoIds = [],
    technology,
    tags,
    links,
    gitHubUrl,
    appleAppStoreUrl,
    googlePlayStoreUrl,
    itchioUrl,
  } = project

  return (
    <div className={styles.details}>
      {/* Project-specific YouTube videos. */}
      {youtubeVideoIds.length > 0 && (
        <ProjectDetailsSection mobileFullWidth>
          {youtubeVideoIds.map((videoId) => (
            <div className={styles.youtube}>
              <YouTubeEmbed videoId={videoId} title={title} />
            </div>
          ))}
        </ProjectDetailsSection>
      )}

      {/* Browse the project's gallery images and videos. */}
      {carousel}

      {/* Show the project's featured image when available. */}
      {heroImageUrl && (
        <ProjectDetailsSection mobileFullWidth>
          <img className={styles.heroImage} src={heroImageUrl} alt="Preview" />
        </ProjectDetailsSection>
      )}

      {/* Show the project's featured video when available. */}
      {heroVideoUrl && (
        <ProjectDetailsSection mobileFullWidth>
          <video
            autoplay
            loop
            muted
            playsinline
            controls
            className={styles.heroVideo}
          >
            <source src={heroVideoUrl} type="video/mp4" />
          </video>
        </ProjectDetailsSection>
      )}

      <article className={styles.card}>
        {/* Project title, date, technology, tags, and GitHub link. */}
        <ProjectDetailsSection className={styles.header}>
          <div className={styles.information}>
            <h1 className={styles.title}>
              {technology && (
                <img
                  className={styles.technology}
                  src={`/img/technologies/${technology}.png`}
                  alt={technology}
                />
              )}
              {title}
              <DateTag dateIsoString={date} className={styles.date} />
            </h1>
            <span className={styles.subtitle}>{subtitle}</span>
            <TagsList tags={tags} />
          </div>
          {gitHubUrl && (
            <ExternalLink
              href={gitHubUrl}
              className={styles.gitHubLink}
              Icon={GitHubIcon}
            >
              View on GitHub
            </ExternalLink>
          )}
        </ProjectDetailsSection>

        {/* Store badges for downloadable or purchasable projects. */}
        {(appleAppStoreUrl || googlePlayStoreUrl || itchioUrl) && (
          <ProjectDetailsSection>
            <StoreLinks
              storeUrls={{
                [DigitalStore.AppleAppStore]: appleAppStoreUrl,
                [DigitalStore.GooglePlayStore]: googlePlayStoreUrl,
                [DigitalStore.ItchIO]: itchioUrl,
              }}
            />
          </ProjectDetailsSection>
        )}

        {/* Additional project or documentation links. */}
        {links && links.length > 0 && (
          <ProjectDetailsSection className={styles.externalLinks}>
            <div className={styles.externalLinks}>
              {links.map((link) => (
                <ExternalLink href={link.href}>{link.text}</ExternalLink>
              ))}
            </div>
          </ProjectDetailsSection>
        )}

        {/* Project details. */}
        {details.length > 0 && !hasMarkdownContent && (
          <ProjectDetailsSection title="Details">
            <ul className={styles.detailsList}>
              {details.map((detail) => (
                <li className={styles.bullet}>{detail}</li>
              ))}
            </ul>
          </ProjectDetailsSection>
        )}

        {hasMarkdownContent && (
          <div className={styles.markdownContent}>{children}</div>
        )}
      </article>
    </div>
  )
}

export default Project
