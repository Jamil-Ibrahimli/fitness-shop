import { Link } from 'react-router-dom'
import type { Product } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { ProductImage } from '../ProductImage/ProductImage'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './ProductCard.module.css'

interface Props {
  product: Product
  /** Показывать короткое описание под названием. */
  withShort?: boolean
  className?: string
}

export function ProductCard({ product, withShort = false, className }: Props) {
  const meta = [product.weight, product.servings && `${product.servings} порц.`].filter(Boolean).join(' · ')

  return (
    <article className={[styles.card, className].filter(Boolean).join(' ')}>
      <Link to={`/catalog/${product.slug}`} className={styles.link}>
        <div className={styles.media}>
          <ProductImage product={product} />
          <StatusBadge status={product.status} short className={styles.badge} />
        </div>
        <div className={styles.body}>
          <p className={styles.brand}>{product.brand}</p>
          <h3 className={styles.name}>{product.name}</h3>
          {withShort && <p className={styles.short}>{product.short}</p>}
          <div className={styles.foot}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {meta && <span className={styles.meta}>{meta}</span>}
          </div>
        </div>
      </Link>
    </article>
  )
}
