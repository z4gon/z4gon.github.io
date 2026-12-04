import type { Technology } from '../../models/enums'
import styles from './TechnologyIcon.module.scss'

interface TechnologyIconProps {
  technology: Technology
  className?: string
}

const TechnologyIcon = ({ technology, className }: TechnologyIconProps) => (
  <img
    src={`/img/technologies/${technology}.png`}
    alt={technology}
    className={className ?? styles.technology}
  />
)

export default TechnologyIcon
