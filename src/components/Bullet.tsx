import classNames from '../utils/classNames'
import styles from './Bullet.module.scss'

interface BulletProps {
  // Hides the bullet when the tags move to their own row (≤1000px screens).
  hideOnSmallScreens?: boolean
}

// The `·` separator used between inline header items.
const Bullet = ({ hideOnSmallScreens = false }: BulletProps) => (
  <span
    className={classNames(styles.bullet, {
      [styles.hiddenOnSmallScreens]: hideOnSmallScreens,
    })}
  >
    ·
  </span>
)

export default Bullet
