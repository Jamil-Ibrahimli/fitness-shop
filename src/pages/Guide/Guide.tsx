import { Link, useParams } from 'react-router-dom'
import { GuideIllustration } from '../../components/GuideIllustration/GuideIllustration'
import { ArrowIcon } from '../../components/Icons/Icons'
import { ProductImage } from '../../components/ProductImage/ProductImage'
import { getGuide, guides } from '../../data/guides'
import { getProduct } from '../../data/products'
import type { Guide as GuideType } from '../../data/types'
import { formatPrice } from '../../lib/format'
import { capsLang } from '../../lib/product'
import { usePageMeta } from '../../lib/usePageMeta'
import { NotFound } from '../NotFound/NotFound'
import styles from './Guide.module.css'

export function Guide() {
  const { slug = '' } = useParams()
  const guide = getGuide(slug)
  if (!guide) return <NotFound />
  return <GuideView guide={guide} />
}

function GuideView({ guide }: { guide: GuideType }) {
  usePageMeta(guide.title, guide.lead)

  const index = guides.findIndex((g) => g.slug === guide.slug)
  const next = guides[(index + 1) % guides.length]
  const product = guide.related ? getProduct(guide.related.productSlug) : undefined

  return (
    <article className={`container ${styles.wrap}`}>
      <header className={styles.head}>
        <nav aria-label="Naviqasiya" className={styles.crumbs}>
          <Link to="/guides">Bələdçilər</Link>
          <span aria-hidden="true">/</span>
          <span className={styles.accent}>{String(index + 1).padStart(2, '0')}</span>
        </nav>
        <h1 className={styles.title}>{guide.title}</h1>
        <p className={styles.lead}>{guide.lead}</p>
        <p className={styles.meta}>
          {guide.readMinutes} dəq · {guide.points.length} bənd
        </p>
      </header>

      <div className={styles.body}>
        <div className={styles.art}>
          <GuideIllustration kind={guide.illustration} />
        </div>

        <div className={styles.content}>
          <ol className={styles.points}>
            {guide.points.map((p, i) => (
              <li key={p.title} className={styles.point}>
                <span className={styles.pointNum} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className={styles.pointTitle}>{p.title}</h2>
                  <p className={styles.pointText}>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {guide.related && product && (
            <aside className={styles.related} aria-label="Lazım olsa">
              <p className={styles.relatedText}>{guide.related.text}</p>
              <Link to={`/catalog/${product.slug}`} className={styles.relatedCard}>
                <ProductImage product={product} className={styles.relatedImg} />
                <span className={styles.relatedInfo}>
                  {product.brand && (
                    <span className={styles.relatedBrand} lang={capsLang(product.brand)}>
                      {product.brand}
                    </span>
                  )}
                  <span className={styles.relatedName} lang={capsLang(product.name)}>
                    {product.name}
                  </span>
                  <span className={styles.relatedPrice}>{formatPrice(product.price)}</span>
                </span>
                <ArrowIcon className={styles.relatedArrow} />
              </Link>
            </aside>
          )}

          <p className={styles.disclaimer}>
            Bunlar sağlam yetkinlər üçün ümumi tövsiyələrdir. Xroniki xəstəlik və ya hamiləlik varsa — əvvəlcə həkimə müraciət edin.
          </p>
        </div>
      </div>

      {next && next.slug !== guide.slug && (
        <Link to={`/guides/${next.slug}`} className={styles.next}>
          <span className={styles.nextCaps}>Növbəti bələdçi</span>
          <span className={styles.nextTitle}>
            {next.title}
            <ArrowIcon size={28} />
          </span>
        </Link>
      )}
    </article>
  )
}
