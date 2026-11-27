import { statusLabels, statusShort } from '../../data/products'
import type { ProductStatus } from '../../data/types'
import styles from './StatusBadge.module.css'

interface Props {
  status: ProductStatus
  /** Короткая подпись для узких карточек. */
  short?: boolean
  className?: string
}

export function StatusBadge({ status, short, className }: Props) {
  const label = short ? statusShort[status] : statusLabels[status]
  return (
    <span
      className={[styles.badge, styles[status], className].filter(Boolean).join(' ')}
      title={short ? statusLabels[status] : undefined}
    >
      <span className={styles.dot} aria-hidden="true" />
      <span aria-hidden={short || undefined}>{label}</span>
      {short && <span className="visually-hidden">{statusLabels[status]}</span>}
    </span>
  )
}
