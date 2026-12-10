import { buildEntryUrl } from '../../utils/entry'
import { type EntryLinkData } from '../../models/Entry'
import Link from '../link/Link'
import classNames from '../../utils/classNames'
import styles from './EntryNav.module.scss'

interface EntryNavProps {
  prev?: EntryLinkData
  next?: EntryLinkData
  showTitles?: boolean
}

const EntryNav = ({ prev, next, showTitles }: EntryNavProps) =>
  (prev || next) && (
    <nav
      className={classNames(styles.nav, showTitles && styles.titles)}
      aria-label="More entries"
    >
      {prev && (
        <Link
          href={buildEntryUrl(prev.type, prev.id)}
          className={classNames(styles.link, styles.prevLink)}
          aria-label={`Older entry: ${prev.title}`}
        >
          {showTitles ? `← ${prev.title}` : '← older'}
        </Link>
      )}
      {next && (
        <Link
          href={buildEntryUrl(next.type, next.id)}
          className={classNames(styles.link, styles.nextLink)}
          aria-label={`Newer entry: ${next.title}`}
        >
          {showTitles ? `${next.title} →` : 'newer →'}
        </Link>
      )}
    </nav>
  )

export default EntryNav
