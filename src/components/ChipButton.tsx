import type { HTMLAttributes } from 'preact'
import { classNames } from '../utils/classNames'
import styles from './ChipButton.module.scss'

interface ChipButtonProps extends HTMLAttributes<HTMLButtonElement> {
  className?: string
  active?: boolean
}

const ChipButton = ({
  className,
  active,
  onClick,
  children,
  ...rest
}: ChipButtonProps) => {
  return (
    <button
      type="button"
      className={classNames(
        styles.chipButton,
        active && styles.active,
        className,
      )}
      aria-pressed={active}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  )
}

export default ChipButton
