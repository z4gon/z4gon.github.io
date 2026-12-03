import styles from './StoreLinks.module.scss'
import Link from '../link/Link'
import type { ComponentChildren } from 'preact'

interface StoreLinksProps {
  appleAppStoreUrl?: string
  googlePlayStoreUrl?: string
  itchioUrl?: string
  // Rendered at the end of the badges row (e.g. a repo link button).
  extraLinks?: ComponentChildren
}

const StoreLinks = ({
  appleAppStoreUrl,
  googlePlayStoreUrl,
  itchioUrl,
  extraLinks,
}: StoreLinksProps) => {
  if (!appleAppStoreUrl && !googlePlayStoreUrl && !itchioUrl && !extraLinks) {
    return null
  }
  return (
    <div className={styles.storeLinks}>
      {itchioUrl && (
        <Link href={itchioUrl} newTab>
          <img
            src="/img/badge/itch-io.svg"
            alt="View on itch.io"
            className={styles.itchioBadge}
          />
        </Link>
      )}
      {appleAppStoreUrl && (
        <Link href={appleAppStoreUrl} newTab>
          <img
            src="/img/badge/app-store.svg"
            alt="Download on the App Store"
            className={styles.appleAppStoreBadge}
          />
        </Link>
      )}
      {googlePlayStoreUrl && (
        <Link href={googlePlayStoreUrl} newTab>
          <img
            src="/img/badge/google-play.png"
            alt="Get it on Google Play"
            className={styles.googlePlayStoreBadge}
          />
        </Link>
      )}
      {extraLinks}
    </div>
  )
}

export default StoreLinks
