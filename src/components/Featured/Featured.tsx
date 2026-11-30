import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { capsLang } from '../../lib/product'
import { orderLink, quickOrderLink } from '../../lib/whatsapp'
import { Button } from '../Button/Button'
import { CountUp } from '../CountUp/CountUp'
import { ArrowIcon, WhatsAppIcon } from '../Icons/Icons'
import { ProductImage } from '../ProductImage/ProductImage'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './Featured.module.css'

interface Stat {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  unit?: string
  label: string
}

/** Верхний ряд — доверие: продажи, отзывы, рейтинг. Показываем только то, что заполнено в данных. */
function trustFor(p: Product): Stat[] {
  const stats: Stat[] = []
  if (p.sold) stats.push({ value: p.sold, suffix: '+', label: 'satılıb' })
  if (p.reviews) stats.push({ value: p.reviews, label: 'müsbət rəy' })
  if (p.rating) stats.push({ value: p.rating, decimals: 1, unit: '★', label: 'reytinq / 5' })
  return stats
}

function StatRow({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null
  return (
    <dl className={styles.stats} style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
      {stats.map((s) => (
        <div key={s.label} className={styles.stat}>
          <dt className={styles.statLabel}>{s.label}</dt>
          <dd className={styles.statValue}>
            {s.prefix}
            <CountUp value={s.value} decimals={s.decimals} />
            {s.suffix}
            {s.unit && <small>{s.unit}</small>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

interface Props {
  product: Product
  /** Номер секции на главной, например «02». */
  num?: string
}

/** «Həftənin hiti»: крупный товар со счётчиками, выбором вкуса и заказом в WhatsApp. */
export function Featured({ product, num }: Props) {
  const uid = useId()
  const values = product.variants?.values ?? []
  const [picked, setPicked] = useState<string | null>(null)
  const trust = trustFor(product)
  const href = picked ? orderLink(product, picked) : quickOrderLink(product)
  const label = product.variants?.label ?? ''

  return (
    <section className={`${styles.feat} dark-grain`} aria-labelledby={`${uid}-name`}>
      <div className={`container ${styles.grid}`}>
        <p className={styles.caps}>
          {num && <span className={styles.num}>{num}</span>} Həftənin hiti
        </p>

        <Link to={`/catalog/${product.slug}`} className={styles.media}>
          <ProductImage product={product} />
          <span className={styles.ribbon}>Hit</span>
        </Link>

        <div className={styles.info}>
          {product.brand && (
            <p className={styles.brand} lang={capsLang(product.brand)}>
              {product.brand}
            </p>
          )}
          <h2 id={`${uid}-name`} className={styles.name} lang={capsLang(product.name)}>
            {product.name}
          </h2>

          <StatRow stats={trust} />

          {values.length > 1 && (
            <fieldset className={styles.flavors}>
              <legend className={styles.flavorsLegend}>
                {label.charAt(0).toLocaleUpperCase('az') + label.slice(1)} seçin
              </legend>
              <div className={styles.chips}>
                {values.map((v) => (
                  <label key={v} className={styles.chip}>
                    <input
                      type="radio"
                      name={`${uid}-flavor`}
                      checked={picked === v}
                      onChange={() => setPicked(v)}
                    />
                    <span>{v}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            <StatusBadge status={product.status} className={styles.badge} />
          </div>

          <Button href={href} size="l" variant="light" block className={styles.cta}>
            <WhatsAppIcon size={26} />
            {product.status === 'soon' ? 'Nə vaxt olacaq?' : 'WhatsApp-da sifariş edin'}
          </Button>
          <p className={styles.hint}>
            {picked ? `Seçildi: ${picked}` : values.length > 1 ? `${label.charAt(0).toLocaleUpperCase('az') + label.slice(1)} seçməsəniz, çatda soruşarıq.` : 'Ön ödəniş yoxdur.'}
          </p>

          <Link to={`/catalog/${product.slug}`} className={styles.more}>
            Ətraflı
            <ArrowIcon size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
