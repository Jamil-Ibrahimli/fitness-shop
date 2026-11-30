import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, products } from '../../data/products'
import type { CategoryId, ProductStatus } from '../../data/types'
import { generalMessage, waLink } from '../../lib/whatsapp'
import { Button } from '../Button/Button'
import { WhatsAppIcon } from '../Icons/Icons'
import { ProductCard } from '../ProductCard/ProductCard'
import { Reveal } from '../Reveal/Reveal'
import styles from './ProductBrowser.module.css'

const statusOrder: ProductStatus[] = ['in-stock', 'preorder', 'soon']

function isCategory(value: string | null): value is CategoryId {
  return categories.some((c) => c.id === value)
}

interface Props {
  /**
   * Каталог: фильтры хранятся в адресе (?cat=protein&stock=1) — ссылку можно отправить клиенту
   * и есть переключатель «Только в наличии».
   * Главная (simple): только категории, адрес не меняется.
   */
  simple?: boolean
}

/** Фильтры + список товаров с кнопкой заказа. Используется в каталоге и на мобильной главной. */
export function ProductBrowser({ simple = false }: Props) {
  const [params, setParams] = useSearchParams()
  const [localCat, setLocalCat] = useState<CategoryId | null>(null)

  const rawCat = params.get('cat')
  const activeCat: CategoryId | null = simple ? localCat : isCategory(rawCat) ? rawCat : null
  const onlyInStock = !simple && params.get('stock') === '1'

  const update = (next: { cat?: CategoryId | null; stock?: boolean }) => {
    const cat = next.cat === undefined ? activeCat : next.cat
    if (simple) {
      setLocalCat(cat)
      return
    }
    const p = new URLSearchParams(params)
    const stock = next.stock === undefined ? onlyInStock : next.stock
    if (cat) p.set('cat', cat)
    else p.delete('cat')
    if (stock) p.set('stock', '1')
    else p.delete('stock')
    setParams(p, { replace: true, preventScrollReset: true })
  }

  const inCategory = activeCat ? products.filter((p) => p.category === activeCat) : products
  const visible = inCategory
    .filter((p) => !onlyInStock || p.status === 'in-stock')
    // В наличии — первыми, остальной порядок как в файле данных.
    .sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status))

  const countFor = (id: CategoryId | null) =>
    products.filter((p) => (!id || p.category === id) && (!onlyInStock || p.status === 'in-stock')).length

  // Пустые категории не показываем, чтобы не было кнопок «в никуда».
  const usedCategories = categories.filter((c) => products.some((p) => p.category === c.id))

  return (
    <>
      <div className={styles.filters}>
        <div className={`container ${styles.filtersInner}`}>
          <div className={styles.chips} role="group" aria-label="Kateqoriyalar">
            <button
              type="button"
              className={styles.chip}
              aria-pressed={activeCat === null}
              onClick={() => update({ cat: null })}
            >
              Hamısı <span className={styles.count}>{countFor(null)}</span>
            </button>
            {usedCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={styles.chip}
                aria-pressed={activeCat === c.id}
                onClick={() => update({ cat: c.id })}
              >
                {c.label} <span className={styles.count}>{countFor(c.id)}</span>
              </button>
            ))}
          </div>

          {!simple && (
            <label className={styles.toggle}>
              <input type="checkbox" checked={onlyInStock} onChange={(e) => update({ stock: e.target.checked })} />
              <span className={styles.switch} aria-hidden="true" />
              Yalnız stokda olanlar
            </label>
          )}
        </div>
      </div>

      <section className={['container', simple && styles.simple].filter(Boolean).join(' ')} aria-label="Məhsullar">
        <p className={styles.result} aria-live="polite">
          Göstərilir: {visible.length}
        </p>

        {visible.length > 0 ? (
          <div className={styles.grid}>
            {visible.map((p) =>
              // На главной карточки плавно подплывают при прокрутке (и заново — при смене категории)
              simple ? (
                <Reveal key={`${activeCat ?? 'all'}-${p.slug}`}>
                  <ProductCard product={p} large withShort withOrder />
                </Reveal>
              ) : (
                // Каталог: компактная карточка, заказ — на странице товара (там выбирают вкус)
                <ProductCard key={p.slug} product={p} />
              ),
            )}
          </div>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Hazırda stokda heç nə yoxdur</p>
            <p>Amma demək olar ki, hər şeyi 5–7 günə sifarişlə gətirə bilərik. Filtri götürün və ya yazın — kömək edək.</p>
            <div className={styles.emptyActions}>
              <Button variant="outline" onClick={() => update({ stock: false })}>
                Hamısını göstər
              </Button>
              <Button href={waLink(generalMessage)}>
                <WhatsAppIcon size={18} />
                Yazın
              </Button>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
