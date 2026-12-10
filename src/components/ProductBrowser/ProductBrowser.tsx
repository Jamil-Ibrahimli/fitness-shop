import { useEffect, useRef, useState } from 'react'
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
  /** Главная: категорией управляет страница (плитки категорий выбирают её снаружи). */
  category?: CategoryId | null
  onCategoryChange?: (cat: CategoryId | null) => void
  /** id для якоря — к нему прокручивают плитки категорий. */
  id?: string
}

/** Фильтры + список товаров с кнопкой заказа. Используется в каталоге и на мобильной главной. */
export function ProductBrowser({ simple = false, category, onCategoryChange, id }: Props) {
  const [params, setParams] = useSearchParams()
  const [localCat, setLocalCat] = useState<CategoryId | null>(null)
  const controlled = category !== undefined

  const rawCat = params.get('cat')
  const simpleCat = controlled ? category : localCat
  const activeCat: CategoryId | null = simple ? simpleCat : isCategory(rawCat) ? rawCat : null
  const onlyInStock = !simple && params.get('stock') === '1'

  const update = (next: { cat?: CategoryId | null; stock?: boolean }) => {
    const cat = next.cat === undefined ? activeCat : next.cat
    if (simple) {
      if (controlled) onCategoryChange?.(cat)
      else setLocalCat(cat)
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

  // Строка категорий на компьютере может листаться вбок — колесо мыши над ней листает её, а не страницу
  // (пока есть куда листать; дошли до края — колесо снова прокручивает страницу).
  const chipsRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = chipsRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return // тачпад уже листает вбок сам
      const max = el.scrollWidth - el.clientWidth
      if (max <= 0) return
      const next = el.scrollLeft + e.deltaY
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return
      e.preventDefault()
      el.scrollLeft = Math.max(0, Math.min(max, next))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  // Пустые категории не показываем, чтобы не было кнопок «в никуда».
  const usedCategories = categories.filter((c) => products.some((p) => p.category === c.id))

  return (
    <>
      <div className={styles.filters} id={id}>
        <div className={`container ${styles.filtersInner}`}>
          {simple ? (
            // Главная: вместо строки всех категорий — одна плашка с тем, что выбрано (плитками выше)
            <div className={styles.current} aria-live="polite">
              <span className={styles.currentChip}>
                {activeCat ? usedCategories.find((c) => c.id === activeCat)?.label : 'Hamısı'}
                <span className={styles.count}>{countFor(activeCat)}</span>
                {activeCat && (
                  <button
                    type="button"
                    className={styles.clear}
                    onClick={() => update({ cat: null })}
                    aria-label="Seçimi sıfırla — bütün məhsullar"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                )}
              </span>
            </div>
          ) : (
            <div ref={chipsRef} className={styles.chips} role="group" aria-label="Kateqoriyalar">
              <button
                type="button"
                className={styles.chip}
                aria-pressed={activeCat === null}
                onClick={() => update({ cat: null })}
              >
                <span className={styles.chipIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <rect x="4" y="4" width="7" height="7" rx="1.5" />
                    <rect x="13" y="4" width="7" height="7" rx="1.5" />
                    <rect x="4" y="13" width="7" height="7" rx="1.5" />
                    <rect x="13" y="13" width="7" height="7" rx="1.5" />
                  </svg>
                </span>
                Hamısı <span className={styles.count}>{countFor(null)}</span>
              </button>
              {usedCategories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={styles.chip}
                  aria-pressed={activeCat === c.id}
                  title={c.short ? c.label : undefined}
                  aria-label={c.short ? `${c.label}, ${countFor(c.id)}` : undefined}
                  onClick={() => update({ cat: c.id })}
                >
                  <span className={styles.chipIcon} aria-hidden="true">
                    <img src={`/images/categories/${c.id}.webp`} alt="" width="26" height="26" loading="lazy" decoding="async" />
                  </span>
                  {c.short ?? c.label} <span className={styles.count}>{countFor(c.id)}</span>
                </button>
              ))}
            </div>
          )}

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
        {/* заголовок для скринридеров: карточки (h3) идут после h1 — без h2 между ними порядок заголовков нарушен */}
        <h2 className="visually-hidden">Məhsullar</h2>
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
