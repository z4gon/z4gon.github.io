import {
  OPEN_FULLSCREEN_IMAGE_EVENT,
  type OpenFullscreenImageDetail,
} from '../../events'
import styles from './OpenFullscreenImageButton.module.scss'

interface OpenFullscreenImageButtonProps {
  imagesUrls: string[]
  imageIndex: number
}

const OpenFullscreenImageButton = ({
  imagesUrls,
  imageIndex,
}: OpenFullscreenImageButtonProps) => (
  <button
    className={styles.openButton}
    type="button"
    aria-label="View image fullscreen"
    onClick={() => {
      const detail: OpenFullscreenImageDetail = { imagesUrls, imageIndex }
      window.dispatchEvent(
        new CustomEvent(OPEN_FULLSCREEN_IMAGE_EVENT, { detail }),
      )
    }}
  >
    <img src="/img/ui/full-screen-icon.png" alt="" aria-hidden="true" />
  </button>
)

export default OpenFullscreenImageButton
