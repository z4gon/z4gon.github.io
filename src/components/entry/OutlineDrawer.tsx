import { useEffect, useState } from 'preact/hooks'
import type { MarkdownHeading } from 'astro'
import ListIcon from '../icons/ListIcon'
import Link from '../link/Link'
import classNames from '../../utils/classNames'
import { isDesktop } from '../../utils/responsive'
import styles from './OutlineDrawer.module.scss'

const OUTLINE_LIST_ID = 'entry-outline-list'
// Heading counts as visible once it's within this many px of the top.
const VISIBLE_HEADING_OFFSET_PX = 100

interface OutlineDrawerProps {
  headings: MarkdownHeading[]
}

const OutlineDrawer = ({ headings }: OutlineDrawerProps) => {
  const [visibleSlug, setVisibleSlug] = useState<string>()

  useEffect(() => {
    const updateVisible = () => {
      let current = headings[0]?.slug

      // Last heading that scrolled past that point.
      for (const { slug } of headings) {
        const element = document.getElementById(slug)
        if (!element) {
          continue
        }
        if (element.getBoundingClientRect().top > VISIBLE_HEADING_OFFSET_PX) {
          break
        }
        current = slug
      }

      setVisibleSlug(current)
    }

    updateVisible()
    window.addEventListener('scroll', updateVisible, { passive: true })
    window.addEventListener('resize', updateVisible)
    return () => {
      window.removeEventListener('scroll', updateVisible)
      window.removeEventListener('resize', updateVisible)
    }
  }, [headings])

  // Default picked once on mount; resizing doesn't change it.
  const [userCollapsed, setUserCollapsed] = useState<boolean | null>(null)
  const isCollapsed = userCollapsed ?? false

  // Set the default on mount; leave it alone if the user already toggled.
  useEffect(() => {
    setUserCollapsed((current) => (current === null ? !isDesktop() : current))
  }, [])

  if (headings.length === 0) {
    return null
  }

  const handleToggle = () => {
    // Use saved state, or the viewport default if clicked before mount.
    const currentlyCollapsed = userCollapsed ?? !isDesktop()
    setUserCollapsed(!currentlyCollapsed)
  }

  // Unset before mount so CSS can pick the default.
  return (
    <nav
      className={styles.outline}
      aria-label="Table of contents"
      data-collapsed={
        userCollapsed === null ? undefined : String(userCollapsed)
      }
    >
      <button
        type="button"
        className={styles.toggle}
        onClick={handleToggle}
        aria-label="Table of Content"
        aria-expanded={!isCollapsed}
        aria-controls={OUTLINE_LIST_ID}
      >
        <ListIcon className={styles.listIcon} />
        <span className={styles.chevron} aria-hidden="true" />
      </button>
      <ol id={OUTLINE_LIST_ID} className={styles.list}>
        {headings.map((heading) => {
          const isActive = heading.slug === visibleSlug
          return (
            <li
              key={heading.slug}
              className={styles.item}
              data-depth={heading.depth}
            >
              <Link
                href={`#${heading.slug}`}
                className={classNames(styles.link, isActive && styles.active)}
                aria-current={isActive ? 'location' : undefined}
              >
                {heading.text}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default OutlineDrawer
