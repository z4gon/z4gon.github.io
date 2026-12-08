import GitHubIcon from './icons/GitHubIcon'
import ExternalLinkIcon from './icons/ExternalLinkIcon'
import ExternalLink from './link/ExternalLink'
import { DigitalStore } from '../models/enums'
import styles from './LinkBadges.module.scss'
import Link from './link/Link'

export interface LinkData {
  label: string
  url: string
}

export interface StoreLinkData {
  store: DigitalStore
  url: string
}

interface LinkBadgesProps {
  gitHubUrl?: string
  // Store name -> store page URL.
  storeLinks?: StoreLinkData[]
  // Label -> external page URL.
  externalLinks?: LinkData[]
}

const STORE_BADGE_ALT_MAP: Record<DigitalStore, string> = {
  [DigitalStore.AppleAppStore]: 'Download on the App Store',
  [DigitalStore.GooglePlayStore]: 'Get it on Google Play',
  [DigitalStore.ItchIO]: 'View on itch.io',
}

const STORE_BADGE_IMG_MAP: Record<DigitalStore, string> = {
  [DigitalStore.AppleAppStore]: '/img/badge/app-store.svg',
  [DigitalStore.GooglePlayStore]: '/img/badge/google-play.png',
  [DigitalStore.ItchIO]: '/img/badge/itch-io.svg',
}

const STORE_BADGE_CLASSNAME_MAP: Record<DigitalStore, string> = {
  [DigitalStore.AppleAppStore]: styles.appleAppStoreBadge,
  [DigitalStore.GooglePlayStore]: styles.googlePlayStoreBadge,
  [DigitalStore.ItchIO]: styles.itchioBadge,
}

const LinkBadges = ({
  storeLinks: storeUrls = [],
  gitHubUrl,
  externalLinks = [],
}: LinkBadgesProps) => {
  if (storeUrls.length === 0 && !gitHubUrl && externalLinks.length === 0) {
    return null
  }

  return (
    <div className={styles.linkBadges}>
      {storeUrls.map((linkData) => {
        return (
          <Link href={linkData.url} newTab key={linkData.url}>
            <img
              src={STORE_BADGE_IMG_MAP[linkData.store]}
              alt={STORE_BADGE_ALT_MAP[linkData.store]}
              className={STORE_BADGE_CLASSNAME_MAP[linkData.store]}
            />
          </Link>
        )
      })}
      {gitHubUrl && (
        <ExternalLink
          key={gitHubUrl}
          href={gitHubUrl}
          className={styles.externalLinkBadge}
          Icon={GitHubIcon}
          iconPosition="start"
        >
          View on GitHub
        </ExternalLink>
      )}
      {externalLinks.map((link) => (
        <ExternalLink
          key={link.url}
          href={link.url}
          className={styles.externalLinkBadge}
          Icon={ExternalLinkIcon}
          iconPosition="end"
        >
          {link.label}
        </ExternalLink>
      ))}
    </div>
  )
}

export default LinkBadges
