import { useEffect, useRef, useState } from 'preact/hooks'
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
  const listRef = useRef<HTMLOListElement>(null)

  // track the last heading scrolled past the top offset
  useEffect(() => {
    const updateVisible = () => {
      let current = headings[0]?.slug

      // pick the last heading above the threshold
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

  // keep the active outline link in view
  useEffect(() => {
    const list = listRef.current
    if (!list) {
      return
    }
    const revealActive = () => {
      // find the highlighted link inside the list
      const active = list.querySelector<HTMLElement>(
        '[aria-current="location"]',
      )
      if (!active) {
        return
      }
      // measure the list and link bounds
      const listRect = list.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      // scroll up when the link sits above the list
      if (activeRect.top < listRect.top) {
        list.scrollTop -= listRect.top - activeRect.top
      } else if (activeRect.bottom > listRect.bottom) {
        // scroll down when the link sits below the list
        list.scrollTop += activeRect.bottom - listRect.bottom
      }
    }
    revealActive()
    // rerun after the list expands on hover or focus
    list.addEventListener('mouseenter', revealActive)
    list.addEventListener('focusin', revealActive)
    return () => {
      list.removeEventListener('mouseenter', revealActive)
      list.removeEventListener('focusin', revealActive)
    }
  }, [visibleSlug, headings])

  if (headings.length === 0) {
    return null
  }

  return (
    <nav className={styles.outline} aria-label="Table of contents">
      <ol ref={listRef} className={styles.list}>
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
