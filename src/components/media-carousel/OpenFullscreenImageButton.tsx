import {
  FULLSCREEN_IMAGES_ATTR,
  FULLSCREEN_INDEX_ATTR,
} from '../../utils/fullscreenImage'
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
    {...{
      [FULLSCREEN_IMAGES_ATTR]: JSON.stringify(imagesUrls),
      [FULLSCREEN_INDEX_ATTR]: imageIndex,
    }}
  >
    <img src="/img/ui/full-screen-icon.png" alt="" aria-hidden="true" />
  </button>
)

export default OpenFullscreenImageButton
