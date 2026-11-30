import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { WhatsAppIcon } from '../../components/Icons/Icons'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { ProductImage } from '../../components/ProductImage/ProductImage'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import { VariantPicker } from '../../components/VariantPicker/VariantPicker'
import { getCategoryLabel, getProduct, products, statusHints } from '../../data/products'
import type { NutritionFact, Product as ProductType } from '../../data/types'
import { formatNumber, formatPrice } from '../../lib/format'
import { capsLang, fullName } from '../../lib/product'
import { usePageMeta } from '../../lib/usePageMeta'
import { orderLink } from '../../lib/whatsapp'
import { NotFound } from '../NotFound/NotFound'
import styles from './Product.module.css'

export function Product() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />
  // key сбрасывает выбранный вкус при переходе на другой товар
  return <ProductView key={product.slug} product={product} />
}

function nutritionRows(p: ProductType): NutritionFact[] {
  const s = p.perServing
  if (!s) return []
  const rows: NutritionFact[] = []
  if (s.calories !== undefined) rows.push({ label: 'Kalori', value: `${formatNumber(s.calories)} kkal` })
  if (s.protein !== undefined) rows.push({ label: 'Zülal', value: `${formatNumber(s.protein)} q` })
  if (s.carbs !== undefined) rows.push({ label: 'Karbohidrat', value: `${formatNumber(s.carbs)} q` })
  if (s.fat !== undefined) rows.push({ label: 'Yağ', value: `${formatNumber(s.fat)} q` })
  return [...rows, ...(s.extra ?? [])]
}

function ProductView({ product }: { product: ProductType }) {
  usePageMeta(
    `${product.name} — ${formatPrice(product.price)}`,
    [`${fullName(product)}${product.weight ? `, ${product.weight}` : ''}.`, product.short, 'Sifariş WhatsApp-da.']
      .filter(Boolean)
      .join(' '),
  )

  const values = product.variants?.values ?? []
  const [picked, setPicked] = useState<string | null>(values.length === 1 ? values[0] : null)
  const [error, setError] = useState<string | null>(null)
  const needsVariant = values.length > 1
  const ready = !needsVariant || picked !== null

  const orderRef = useRef<HTMLDivElement>(null)
  const [orderVisible, setOrderVisible] = useState(true)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const order = orderRef.current
    const footer = document.getElementById('site-footer')
    if (!order || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === order) setOrderVisible(e.isIntersecting)
        else setFooterVisible(e.isIntersecting)
      }
    })
    io.observe(order)
    if (footer) io.observe(footer)
    return () => io.disconnect()
  }, [])

  const pick = (v: string) => {
    setPicked(v)
    setError(null)
  }

  const askForVariant = () => {
    setError(`Əvvəlcə ${product.variants?.label ?? 'variant'} seçin — nəyi gətirəcəyimizi dərhal bilək.`)
    const el = orderRef.current
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el?.querySelector<HTMLInputElement>('input[type="radio"]')?.focus({ preventScroll: true })
  }

  const ctaLabel = product.status === 'soon' ? 'Nə vaxt olacaq?' : 'WhatsApp-da sifariş edin'

  const renderCta = (className: string, label = ctaLabel) =>
    ready ? (
      <a className={className} href={orderLink(product, picked ?? undefined)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon size={20} />
        {label}
      </a>
    ) : (
      <button type="button" className={className} onClick={askForVariant}>
        <WhatsAppIcon size={20} />
        {label}
      </button>
    )

  const rows = nutritionRows(product)
  const s = product.perServing
  const hero =
    s?.protein !== undefined
      ? { value: formatNumber(s.protein), unit: 'q', label: 'porsiyada zülal' }
      : s?.extra?.[0]
        ? { value: s.extra[0].value.replace(/\s.*$/, ''), unit: s.extra[0].value.replace(/^\S+\s?/, ''), label: s.extra[0].label }
        : null

  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.isHit && p.category !== product.category && p.slug !== product.slug),
  ].slice(0, 4)

  // Разделы ниже показываются, только если для них есть данные. Номера идут подряд.
  const showNutrition = Boolean(s) && (rows.length > 0 || hero !== null)
  const hasNote = (product.note?.length ?? 0) > 0
  let sectionNum = 0
  const nextNum = () => String(++sectionNum).padStart(2, '0')

  const categoryLabel = getCategoryLabel(product.category)
  const meta = [product.weight, product.servings && `${product.servings} porsiya`].filter(Boolean)

  return (
    <>
      <div className={`container ${styles.top}`}>
        <nav aria-label="Naviqasiya" className={styles.crumbs}>
          <Link to="/catalog">Kataloq</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/catalog?cat=${product.category}`}>{categoryLabel}</Link>
        </nav>

        <div className={styles.layout}>
          <div className={styles.media}>
            <ProductImage product={product} eager />
          </div>

          <div className={styles.info}>
            {product.brand && (
              <p className={styles.brand} lang={capsLang(product.brand)}>
                {product.brand}
              </p>
            )}
            <h1 className={styles.title} lang={capsLang(product.name)}>
              {product.name}
            </h1>
            {meta.length > 0 && (
              <p className={styles.meta}>{meta.join(' · ')}</p>
            )}

            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              <StatusBadge status={product.status} />
            </div>
            <p className={styles.hint}>{statusHints[product.status]}</p>

            {product.short && <p className={styles.short}>{product.short}</p>}

            <div ref={orderRef} className={styles.order}>
              {product.variants && needsVariant && (
                <VariantPicker variants={product.variants} value={picked} onChange={pick} error={error} />
              )}
              {renderCta(styles.cta)}
              <p className={styles.ctaNote}>Hazır mesajla WhatsApp açılacaq. Ön ödəniş tələb olunmur.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Состав ---------- */}
      {s && showNutrition && (
        <section className={styles.section} aria-labelledby="nutrition-title">
          <div className="container">
            <SectionHead id="nutrition-title" num={nextNum()} label={`Porsiya — ${s.size}`} title="Tərkibi" />
            <div className={styles.nutrition}>
              {hero && (
                <p className={styles.bigFigure}>
                  <span className={styles.bigValue}>
                    {hero.value}
                    <small>{hero.unit}</small>
                  </span>
                  <span className={styles.bigLabel}>{hero.label}</span>
                </p>
              )}
              <dl className={styles.table}>
                {rows.map((r) => (
                  <div key={r.label} className={styles.tableRow}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
                {product.servings && (
                  <div className={styles.tableRow}>
                    <dt>Qutuda porsiya</dt>
                    <dd>{product.servings}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Описание ---------- */}
      {hasNote && (
        <section className={styles.section} aria-labelledby="note-title">
          <div className="container">
            <SectionHead id="note-title" num={nextNum()} label="Təsvir" title="Məhsul haqqında" />
            <div className={styles.note}>
              {product.note?.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Похожие ---------- */}
      {related.length > 0 && (
        <section className={styles.section} aria-labelledby="related-title">
          <div className="container">
            <SectionHead
              id="related-title"
              num={nextNum()}
              label="Baxmağa dəyər"
              title="Bununla birlikdə alırlar"
              link={{ to: '/catalog', text: 'Bütün kataloq' }}
            />
            <div className={styles.related}>
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Закреплённая панель на мобильных ---------- */}
      <div
        className={[styles.sticky, (orderVisible || footerVisible) && styles.stickyHidden].filter(Boolean).join(' ')}
        aria-hidden={orderVisible || footerVisible}
        inert={orderVisible || footerVisible}
      >
        <div className={styles.stickyPrice}>
          <span className={styles.stickyName}>{picked ?? product.name}</span>
          <span className={styles.stickyValue}>{formatPrice(product.price)}</span>
        </div>
        {renderCta(styles.stickyCta, product.status === 'soon' ? 'Soruşun' : 'Sifariş edin')}
      </div>
    </>
  )
}
