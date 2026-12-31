import { useEffect, useState } from 'preact/hooks'
import type { MarkdownHeading } from 'astro'
import Link from '../link/Link'
import classNames from '../../utils/classNames'
import styles from './OutlineDrawer.module.scss'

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

  if (headings.length === 0) {
    return null
  }

  return (
    <nav className={styles.outline} aria-label="Table of contents">
      <ol className={styles.list}>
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
                <span className={styles.linkText}>{heading.text}</span>
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default OutlineDrawer
