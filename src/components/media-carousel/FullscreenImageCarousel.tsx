import { useEffect, useState } from 'preact/hooks'
import {
  OPEN_FULLSCREEN_IMAGE_EVENT,
  type OpenFullscreenImageDetail,
} from '../../events'
import styles from './FullscreenImageCarousel.module.scss'

const FullscreenImageCarousel = () => {
  const [imagesUrls, setImagesUrls] = useState<string[]>([])
  const [currentIndex, setCurrentIndex] = useState<number | null>(null)

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<OpenFullscreenImageDetail>).detail
      setImagesUrls(detail.imagesUrls)
      setCurrentIndex(detail.imageIndex)
    }

    window.addEventListener(OPEN_FULLSCREEN_IMAGE_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_FULLSCREEN_IMAGE_EVENT, onOpen)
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

        <button
          className={styles.nextButton}
          type="button"
          aria-label="Next image"
          onClick={next}
        >
          <img src="/img/ui/chevron-right-icon.png" alt="" aria-hidden="true" />
        </button>

        <button
          className={styles.previousButton}
          type="button"
          aria-label="Previous image"
          onClick={previous}
        >
          <img src="/img/ui/chevron-right-icon.png" alt="" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default FullscreenImageCarousel
