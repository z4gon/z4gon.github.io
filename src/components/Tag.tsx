import type { ComponentChildren } from 'preact'
import styles from './Tag.module.scss'

interface TagProps {
  children?: ComponentChildren
}

const Tag = ({ children }: TagProps) => (
  <span className={styles.tag}>{children}</span>
)

export default Tag
