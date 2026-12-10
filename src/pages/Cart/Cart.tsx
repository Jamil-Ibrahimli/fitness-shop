import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { ArrowIcon, MinusIcon, PlusIcon, WhatsAppIcon } from '../../components/Icons/Icons'
import { ProductImage } from '../../components/ProductImage/ProductImage'
import { store } from '../../data/store'
import { cartMax, clearCart, removeFromCart, setQty, useCart } from '../../lib/cart'
import { formatPrice } from '../../lib/format'
import { capsLang } from '../../lib/product'
import { useIsDesktop } from '../../lib/useIsDesktop'
import { usePageMeta } from '../../lib/usePageMeta'
import { cartLink } from '../../lib/whatsapp'
import styles from './Cart.module.css'

// QR-код — только на компьютере, на телефон не загружается
const WaQr = lazy(() => import('../../components/WaQr/WaQr'))

export function Cart() {
  usePageMeta('Səbət', 'Seçdiyiniz məhsullar. Sifariş bir mesajla WhatsApp-da.')
  const { lines, count, total } = useCart()
  const isDesktop = useIsDesktop()

  if (lines.length === 0) {
    return (
      <section className={`container ${styles.empty}`}>
        <img className={styles.emptyMark} src="/images/logo-mark.webp" alt="" width="295" height="320" />
        <p className={`caps ${styles.kicker}`}>Səbət</p>
        <h1 className={styles.title}>Səbət boşdur</h1>
        <p className={styles.emptyText}>Kataloqdan məhsul seçin və «Səbətə əlavə edin» düyməsinə basın.</p>
        <Button to="/catalog" size="l">
          Kataloqa
          <ArrowIcon />
        </Button>
      </section>
    )
  }

  const link = cartLink(lines)

  return (
    <div className={`container ${styles.page}`}>
      <p className={`caps ${styles.kicker}`}>
        <span className={styles.accent}>Səbət</span> · {count} əd.
      </p>
      <h1 className={styles.title}>Səbət</h1>

      <div className={styles.layout}>
        <ul className={styles.list} aria-label="Səbətdəki məhsullar">
          {lines.map((l) => {
            const name = `${l.product.name}${l.variant ? `, ${l.variant}` : ''}`
            return (
              <li key={`${l.slug}|${l.variant ?? ''}`} className={styles.line}>
                <Link to={`/catalog/${l.slug}`} className={styles.thumb} tabIndex={-1} aria-hidden="true">
                  <ProductImage product={l.product} />
                </Link>

                <div className={styles.info}>
                  {l.product.brand && (
                    <p className={styles.brand} lang={capsLang(l.product.brand)}>
                      {l.product.brand}
                    </p>
                  )}
                  <Link to={`/catalog/${l.slug}`} className={styles.name} lang={capsLang(l.product.name)}>
                    {l.product.name}
                  </Link>
                  {l.variant && l.product.variants && (
                    <p className={styles.variant}>
                      {l.product.variants.label}: <b>{l.variant}</b>
                    </p>
                  )}
                  {l.product.status === 'preorder' && <p className={styles.preorder}>Sifarişlə</p>}
                  <p className={styles.unit}>{formatPrice(l.product.price)} / əd.</p>
                </div>

                <div className={styles.controls}>
                  <div className={styles.stepper} role="group" aria-label={`Say: ${name}`}>
                    <button
                      type="button"
                      onClick={() => setQty(l.slug, l.variant, l.qty - 1)}
                      aria-label={l.qty === 1 ? `Silin: ${name}` : `Azaldın: ${name}`}
                    >
                      <MinusIcon size={16} />
                    </button>
                    <output aria-live="polite">{l.qty}</output>
                    <button
                      type="button"
                      onClick={() => setQty(l.slug, l.variant, l.qty + 1)}
                      disabled={l.qty >= cartMax}
                      aria-label={`Artırın: ${name}`}
                    >
                      <PlusIcon size={16} />
                    </button>
                  </div>
                  <p className={styles.lineTotal}>{formatPrice(l.qty * l.product.price)}</p>
                  <button type="button" className={styles.remove} onClick={() => removeFromCart(l.slug, l.variant)}>
                    Silin
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <aside className={styles.summary} aria-label="Sifariş">
          <div className={styles.totalRow}>
            <span>Cəmi</span>
            <b>{formatPrice(total)}</b>
          </div>
          <p className={styles.totalNote}>
            {count} əd. · Çatdırılma Bakı daxilində. Ödəniş təhvil zamanı, ön ödəniş yoxdur.
          </p>
          <a className={styles.cta} href={link} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={22} />
            WhatsApp-da sifariş edin
          </a>
          <p className={styles.ctaNote}>Bütün siyahı ilə hazır mesaj açılacaq — sadəcə göndərin.</p>

          {/* только компьютер: тот же заказ с телефона по QR-коду или по номеру */}
          {isDesktop && (
            <div className={styles.qr}>
              <Suspense fallback={<div className={styles.qrCode} />}>
                <WaQr value={link} size={120} className={styles.qrCode} />
              </Suspense>
              <div className={styles.qrText}>
                <p className={styles.qrTitle}>Telefonla sifariş edin</p>
                <p>Kameranı koda tutun — WhatsApp-da bu siyahı açılacaq.</p>
                <p className={styles.qrPhone}>
                  və ya nömrə: <b>{store.phoneDisplay}</b>
                </p>
              </div>
            </div>
          )}

          <div className={styles.summaryLinks}>
            <Link to="/catalog">Alış-verişə davam edin</Link>
            <button type="button" onClick={clearCart}>
              Səbəti təmizləyin
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
