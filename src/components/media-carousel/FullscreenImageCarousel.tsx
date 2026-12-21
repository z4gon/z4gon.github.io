import { useEffect, useState } from 'preact/hooks'
import {
  FULLSCREEN_IMAGES_ATTR,
  FULLSCREEN_INDEX_ATTR,
} from '../../utils/fullscreenImage'
import styles from './FullscreenImageCarousel.module.scss'

const FullscreenImageCarousel = () => {
  const [imagesUrls, setImagesUrls] = useState<string[]>([])
  const [currentIndex, setCurrentIndex] = useState<number | null>(null)

  useEffect(() => {
    // markdown ::image buttons are static HTML, not islands, so any element
    // with the data attributes opens the viewer
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>(
        `[${FULLSCREEN_IMAGES_ATTR}]`,
      )
      if (!trigger) {
        return
      }
      // prevent the browser from opening the image file directly
      event.preventDefault()
      setImagesUrls(
        JSON.parse(trigger.getAttribute(FULLSCREEN_IMAGES_ATTR) ?? '[]'),
      )
      setCurrentIndex(Number(trigger.getAttribute(FULLSCREEN_INDEX_ATTR)))
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (currentIndex === null || imagesUrls.length === 0) {
    return null
  }

  const close = () => {
    setImagesUrls([])
    setCurrentIndex(null)
  }

  const next = () => {
    setCurrentIndex((index) =>
      index === null ? null : (index + 1) % imagesUrls.length,
    )
  }

  const previous = () => {
    setCurrentIndex((index) =>
      index === null
        ? null
        : (index - 1 + imagesUrls.length) % imagesUrls.length,
    )
  }

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      <div
        style={{ backgroundImage: `url(${imagesUrls[currentIndex]})` }}
        className={styles.image}
        // hack to make div listen to on key down
        tabIndex={0}
        role="group"
        aria-label={`Image ${currentIndex + 1} of ${imagesUrls.length}`}
        onKeyDown={(event) => {
          // on next
          if (event.key === 'ArrowRight') {
            next()
          }
          // on previous
          if (event.key === 'ArrowLeft') {
            previous()
          }
          // on esc
          if (event.key === 'Escape') {
            close()
          }
        }}
      >
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Close image viewer"
          onClick={close}
        >
          <img src="/img/ui/close-icon.png" alt="" aria-hidden="true" />
        </button>

        {imagesUrls.length > 1 && (
          <>
            <button
              className={styles.nextButton}
              type="button"
              aria-label="Next image"
              onClick={next}
            >
              <img
                src="/img/ui/chevron-right-icon.png"
                alt=""
                aria-hidden="true"
              />
            </button>

            <button
              className={styles.previousButton}
              type="button"
              aria-label="Previous image"
              onClick={previous}
            >
              <img
                src="/img/ui/chevron-right-icon.png"
                alt=""
                aria-hidden="true"
              />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default FullscreenImageCarousel
