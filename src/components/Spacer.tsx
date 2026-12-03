import type { CSSProperties } from 'preact'
import styles from './Spacer.module.scss'

type SpacerAmount = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl'
type ScreenSize = 'phone' | 'tablet' | 'desktop'

// A single amount for all screens, or per-screen amounts.
// Unset sizes inherit from the next smaller one (phone < tablet < desktop).
type ResponsiveAmount = SpacerAmount | Partial<Record<ScreenSize, SpacerAmount>>

const DEFAULT_AMOUNT: SpacerAmount = 'md'

const amountToRem: Record<SpacerAmount, string> = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '2rem',
  xl: '4rem',
  xxl: '8rem',
  xxxl: '10rem',
}

interface SpacerProps {
  amount: ResponsiveAmount
}

const Spacer = ({ amount }: SpacerProps) => {
  const amounts: Record<ScreenSize, SpacerAmount> =
    typeof amount === 'string'
      ? { phone: amount, tablet: amount, desktop: amount }
      : {
          phone: amount.phone ?? DEFAULT_AMOUNT,
          tablet: amount.tablet ?? amount.phone ?? DEFAULT_AMOUNT,
          desktop:
            amount.desktop ?? amount.tablet ?? amount.phone ?? DEFAULT_AMOUNT,
        }

  const style = {
    '--spacer-amount': amountToRem[amounts.phone],
    '--spacer-phone': amountToRem[amounts.phone],
    '--spacer-tablet': amountToRem[amounts.tablet],
    '--spacer-desktop': amountToRem[amounts.desktop],
  } as CSSProperties

  return <div className={styles.spacer} style={style} />
}

export default Spacer
