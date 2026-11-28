import styles from './Avatar.module.scss'
import classNames from '../../utils/classNames'

interface AvatarProps {
  username: string
  pictureUrl: string
  small?: boolean
}

const Avatar = ({ username, pictureUrl, small = false }: AvatarProps) => {
  return (
    <div
      className={classNames(styles.avatar, {
        [styles.small]: small,
      })}
    >
      <img src={pictureUrl} alt={username} />
      <div className={styles.username}>{username}</div>
    </div>
  )
}

export default Avatar
