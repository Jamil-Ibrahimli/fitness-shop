import { Link } from 'react-router-dom'
import type { Product } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { capsLang } from '../../lib/product'
import { quickOrderLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../Icons/Icons'
import { ProductImage } from '../ProductImage/ProductImage'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './ProductCard.module.css'

interface Props {
  product: Product
  /** Показывать короткое описание под названием. */
  withShort?: boolean
  /** Крупный вид на телефоне — для списка в одну колонку. */
  large?: boolean
  /** Крупная карточка в сетке (главный хит на компьютере) — грузить полное фото. */
  big?: boolean
  /** Кнопка «Заказать в WhatsApp» прямо в карточке. */
  withOrder?: boolean
  className?: string
}

export function ProductCard({ product, withShort = false, large = false, big = false, withOrder = false, className }: Props) {
  const meta = [product.weight, product.servings && `${product.servings} porsiya`].filter(Boolean).join(' · ')
  const orderLabel = product.status === 'soon' ? 'Nə vaxt olacaq?' : 'WhatsApp-da sifariş edin'

  return (
    <article className={[styles.card, large && styles.large, className].filter(Boolean).join(' ')}>
      <Link to={`/catalog/${product.slug}`} className={styles.link}>
        <div className={styles.media}>
          <ProductImage product={product} large={large || big} />
          <StatusBadge status={product.status} short className={styles.badge} />
        </div>
        <div className={styles.body}>
          {product.brand && (
            <p className={styles.brand} lang={capsLang(product.brand)}>
              {product.brand}
            </p>
          )}
          <h3 className={styles.name} lang={capsLang(product.name)}>
            {product.name}
          </h3>
          {withShort && product.short && <p className={styles.short}>{product.short}</p>}
          <div className={styles.foot}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {meta && <span className={styles.meta}>{meta}</span>}
          </div>
        </div>
      </Link>

      {withOrder && (
        <a
          className={[styles.order, product.status === 'soon' && styles.orderSoon].filter(Boolean).join(' ')}
          href={quickOrderLink(product)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${orderLabel}: ${product.name}`}
        >
          <WhatsAppIcon size={20} />
          {orderLabel}
        </a>
      )}
    </article>
  )
}
