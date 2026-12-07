import { toChildArray, type ComponentChildren } from 'preact'
import { DigitalStore } from '../models/enums'
import styles from './StoreBadges.module.scss'
import Link from './link/Link'

// Store name -> store page URL.
export type StoreUrls = Partial<Record<DigitalStore, string>>

interface StoreBadgesProps {
  storeUrls?: StoreUrls
  // Rendered at the end of the badges row (e.g. a repo link button).
  extraLinks?: ComponentChildren
}

// Badge image, SCSS class and alt text per store.
const BADGES: Record<
  DigitalStore,
  { imageUrl: string; className: string; alt: string }
> = {
  [DigitalStore.AppleAppStore]: {
    imageUrl: '/img/badge/app-store.svg',
    className: 'appleAppStoreBadge',
    alt: 'Download on the App Store',
  },
  [DigitalStore.GooglePlayStore]: {
    imageUrl: '/img/badge/google-play.png',
    className: 'googlePlayStoreBadge',
    alt: 'Get it on Google Play',
  },
  [DigitalStore.ItchIO]: {
    imageUrl: '/img/badge/itch-io.svg',
    className: 'itchioBadge',
    alt: 'View on itch.io',
  },
}

const StoreBadges = ({ storeUrls = {}, extraLinks }: StoreBadgesProps) => {
  const hasStores = Object.values(storeUrls).some(Boolean)
  // toChildArray flattens fragment/array children, so empty extraLinks are ignored
  if (!hasStores && toChildArray(extraLinks).length === 0) {
    return null
  }

  return (
    <div className={styles.storeBadges}>
      {Object.values(DigitalStore).map((store) => {
        const url = storeUrls[store]
        if (!url) {
          return null
        }
        const badge = BADGES[store]
        return (
          <Link href={url} newTab key={store}>
            <img
              src={badge.imageUrl}
              alt={badge.alt}
              className={styles[badge.className]}
            />
          </Link>
        )
      })}
      {extraLinks}
    </div>
  )
}

export default StoreBadges
