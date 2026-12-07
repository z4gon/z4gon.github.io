import type { FunctionalComponent, ComponentChildren } from 'preact'
import styles from './ExternalLink.module.scss'
import DefaultIcon from '../icons/ExternalLinkIcon'
import classNames from '../../utils/classNames'
import Link from './Link'

export type IconPosition = 'start' | 'end'

export type IconComponent = FunctionalComponent<{ className?: string }>

interface ExternalLinkProps {
  href: string
  className?: string
  Icon?: IconComponent
  // Where the icon renders relative to the label.
  iconPosition?: IconPosition
  children: ComponentChildren
}

const ExternalLink = ({
  href,
  className,
  Icon,
  iconPosition = 'end',
  children,
}: ExternalLinkProps) => {
  const icon = Icon ? (
    <Icon className={styles.iconSvg} />
  ) : (
    <DefaultIcon className={styles.iconSvg} />
  )

  return (
    <Link
      href={href}
      newTab
      className={classNames(styles.externalLink, className, {
        [styles.iconStart]: iconPosition === 'start',
      })}
    >
      {iconPosition === 'start' && icon}
      {children}
      {iconPosition === 'end' && icon}
    </Link>
  )
}

export default ExternalLink
