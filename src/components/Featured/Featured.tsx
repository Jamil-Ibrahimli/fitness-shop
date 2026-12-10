import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../data/types'
import { accusative, flavorColor } from '../../lib/flavor'
import { formatNumber, formatPrice } from '../../lib/format'
import { capsLang } from '../../lib/product'
import { orderLink, quickOrderLink } from '../../lib/whatsapp'
import { Button } from '../Button/Button'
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

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Число с фиксированным количеством знаков после запятой — пока идёт счёт, ширина не прыгает. */
function fixed(n: number, decimals: number): string {
  if (!decimals) return formatNumber(Math.round(n))
  const [int, dec] = n.toFixed(decimals).split('.')
  return `${formatNumber(Number(int))},${dec}`
}

interface TweenProps {
  value: number
  /** С какого числа считать. Равно value — без анимации. */
  from: number
  /** Запустить счёт (панель стала активной и видна на экране). */
  run: boolean
  duration: number
  /** Знаков после запятой; 'price' — цена: в процессе 2 знака, в конце как везде (65 ₼ / 60,20 ₼). */
  kind: number | 'price'
}

/**
 * Число, которое пересчитывается на глазах от `from` до `value`.
 * Пишет текст прямо в DOM: 60 кадров в секунду без перерисовок React.
 * Перезапускается только когда меняется run/from/value — выбор вкуса счёт не сбивает.
 */
function Tween({ value, from, run, duration, kind }: TweenProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const format = kind === 'price' ? priceStep : (n: number) => fixed(n, kind)
    const formatFinal = kind === 'price' ? formatPrice : format
    const el = ref.current
    if (!el) return
    if (!run || from === value || reducedMotion()) {
      el.textContent = formatFinal(value)
      return
    }
    let frame = 0
    // старт — по времени первого кадра: метка кадра бывает раньше performance.now(),
    // и тогда первый шаг уходит в обратную сторону (141,19 → 140,04 → вверх)
    let start = -1
    el.textContent = format(from)
    const tick = (now: number) => {
      if (start < 0) start = now
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3) // плавное замедление в конце
      el.textContent = t < 1 ? format(from + (value - from) * eased) : formatFinal(value)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, from, run, duration, kind])

  return (
    <>
      {/* текст ставит useLayoutEffect — до отрисовки, так что пустым span не бывает */}
      <span ref={ref} aria-hidden="true" />
      {/* для скринридеров — сразу итоговое число */}
      <span className="visually-hidden">{kind === 'price' ? formatPrice(value) : fixed(value, kind)}</span>
    </>
  )
}

/** Первый показ — счёт от нуля, подольше. Смена товара — быстрый пересчёт со старых чисел. */
const FIRST_MS = 2000
const SWITCH_MS = 700

function priceStep(n: number): string {
  return `${fixed(n, 2)} ₼`
}

function StatRow({ stats, fromStats, run }: { stats: Stat[]; fromStats: Stat[] | null; run: boolean }) {
  if (stats.length === 0) return null
  return (
    <dl className={styles.stats} style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
      {stats.map((s) => {
        const decimals = s.decimals ?? 0
        const from = fromStats ? (fromStats.find((f) => f.label === s.label)?.value ?? 0) : 0
        return (
          <div key={s.label} className={styles.stat}>
            <dt className={styles.statLabel}>{s.label}</dt>
            <dd className={styles.statValue}>
              {s.prefix}
              <Tween
                value={s.value}
                from={from}
                run={run}
                duration={fromStats ? SWITCH_MS : FIRST_MS}
                kind={decimals}
              />
              {s.suffix}
              {s.unit && <small>{s.unit}</small>}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

/**
 * Подсказка «листайте»: палец один раз (3 с) проводит по фото справа налево, за ним тянется след,
 * а само фото чуть сдвигается, приоткрывая следующее. Потом подсказка гаснет.
 * Рука — силуэт «touch» из Material Icons (Apache 2.0).
 */
function SwipeHint({ onEnd }: { onEnd: () => void }) {
  return (
    <div
      className={styles.swipeHint}
      aria-hidden="true"
      onAnimationEnd={(e) => {
        // ждём конца только своей анимации (затухание), а не трёх циклов пальца внутри
        if (e.target === e.currentTarget) onEnd()
      }}
    >
      <div className={styles.gesture}>
        <span className={styles.trail} />
        <span className={styles.hand}>
          <span className={styles.touch} />
          <svg viewBox="0 0 24 24" width="72" height="72">
            <path d="M18.84 15.87l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z" />
          </svg>
        </span>
      </div>
    </div>
  )
}

/**
 * Подсказка показывается один раз за сеанс: пока открыта вкладка, перезагрузки её не возвращают.
 * Закрыли вкладку — в следующий раз покажется снова. Если хранилище недоступно (приватный режим
 * в старом Safari и т. п.) — хотя бы один раз за загрузку страницы.
 */
const HINT_KEY = 'abcform-swipe-hint'

function hintSeen(): boolean {
  try {
    return sessionStorage.getItem(HINT_KEY) === '1'
  } catch {
    return hintShownNoStorage
  }
}

function markHintSeen(): void {
  hintShownNoStorage = true
  try {
    sessionStorage.setItem(HINT_KEY, '1')
  } catch {
    /* хранилище недоступно — хватит флага в памяти */
  }
}

let hintShownNoStorage = false

interface PanelProps {
  product: Product
  /** Товар, который был на экране до этого: с его чисел начинается пересчёт. */
  from: Product | null
  active: boolean
  /** Блок уже показался на экране — можно запускать волну по кнопкам вкусов и счёт. */
  seen: boolean
  picked: string | null
  onPick: (value: string) => void
}

/** Данные одного хита. Все панели лежат в одной ячейке: блок берёт высоту самой высокой, видна только активная. */
function Panel({ product, from, active, seen, picked, onPick }: PanelProps) {
  const uid = useId()
  const values = product.variants?.values ?? []
  const trust = trustFor(product)
  const run = active && seen
  const href = picked ? orderLink(product, picked) : quickOrderLink(product)
  const label = product.variants?.label ?? ''
  const Label = label.charAt(0).toLocaleUpperCase('az') + label.slice(1)
  const hasChoice = values.length > 1
  const ctaText = product.status === 'soon' ? 'Nə vaxt olacaq?' : 'WhatsApp-da sifariş edin'

  return (
    <div className={[styles.panel, active && styles.active].filter(Boolean).join(' ')} aria-hidden={!active} inert={!active}>
      <div className={styles.top}>
        {product.brand && (
          <p className={styles.brand} lang={capsLang(product.brand)}>
            {product.brand}
          </p>
        )}
        <h2 className={styles.name} lang={capsLang(product.name)}>
          {product.name}
        </h2>

        <StatRow stats={trust} fromStats={from ? trustFor(from) : null} run={run} />

        <div className={styles.priceRow}>
          <span className={styles.price}>
            <Tween
              value={product.price}
              from={from?.price ?? product.price}
              run={run}
              duration={SWITCH_MS}
              kind="price"
            />
          </span>
          <StatusBadge status={product.status} className={styles.badge} />
        </div>

        {/* Шаг 01 — выбор вкуса (только если вкусов несколько) */}
        {hasChoice && (
          <fieldset className={[styles.flavors, active && seen && styles.wave].filter(Boolean).join(' ')}>
            <legend className={styles.step}>
              <span className={styles.stepNum}>01</span> {accusative(Label)} seçin
            </legend>
            <div className={styles.chips}>
              {values.map((v, i) => (
                <label key={v} className={styles.chip} style={{ '--i': i } as CSSProperties}>
                  <input type="radio" name={`${uid}-flavor`} checked={picked === v} onChange={() => onPick(v)} />
                  <span>
                    <i className={styles.swatch} style={{ background: flavorColor(v) }} aria-hidden="true" />
                    {v}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      {/* Кнопка сразу под вкусами (или под ценой, если вкусов нет) */}
      <div className={styles.bottom}>
        {hasChoice && (
          <p className={styles.step}>
            <span className={styles.stepNum}>02</span> Sifariş edin
          </p>
        )}
        <Button href={href} size="l" variant="light" block className={styles.cta}>
          <WhatsAppIcon size={26} />
          <span className={styles.ctaText}>
            {ctaText}
            {/* выбранный вкус — второй строкой под надписью */}
            {picked && <small className={styles.ctaSub}>{picked}</small>}
          </span>
        </Button>
        <p className={styles.hint}>
          {picked
            ? `Seçildi: ${picked}. Mesajda ${label} artıq yazılıb.`
            : hasChoice
              ? `${Label} seçməsəniz, çatda soruşarıq.`
              : 'Ön ödəniş yoxdur.'}
        </p>

        <Link to={`/catalog/${product.slug}`} className={styles.more}>
          Ətraflı
          <ArrowIcon size={16} />
        </Link>
      </div>
    </div>
  )
}

interface Props {
  products: Product[]
  /** Номер секции на главной, например «02». */
  num?: string
}

/**
 * «Hitlər» на телефоне: листается только фото (пальцем или стрелками),
 * данные под ним меняются на месте, высота блока не прыгает.
 */
export function Featured({ products, num }: Props) {
  const uid = useId()
  const [index, setIndex] = useState(0)
  // предыдущий слайд — с его чисел начинается пересчёт цены и счётчиков
  const [prev, setPrev] = useState<number | null>(null)
  const [picked, setPicked] = useState<string | null>(null)
  const [seen, setSeen] = useState(false)
  // подсказка-палец: ждёт появления фото на экране → играет → убрана
  const [hint, setHint] = useState<'wait' | 'play' | 'done'>('wait')
  const trackRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const count = products.length

  // подсказка пропадает от настоящего свайпа в сторону или нажатия на точку
  // (просто касание фото, когда листают страницу вниз, её не убирает)
  const stopHint = () => setHint((h) => (h === 'done' ? h : 'done'))

  // Какой слайд сейчас в рамке — по прокрутке ленты (и при свайпе, и после нажатия на точку)
  const onScroll = () => {
    const el = trackRef.current
    if (!el) return
    // палец ушёл вбок дальше 24 px — это свайп; мелкий сдвиг при вертикальной прокрутке не считается
    if (Math.abs(el.scrollLeft - index * el.clientWidth) > 24) stopHint()
    const i = Math.round(el.scrollLeft / el.clientWidth)
    if (i !== index && i >= 0 && i < count) {
      setPrev(index)
      setIndex(i)
      setPicked(null) // вкус от прошлого товара в сообщение не попадёт
    }
  }

  const go = (i: number) => {
    const el = trackRef.current
    if (!el) return
    stopHint()
    el.scrollTo({ left: i * el.clientWidth, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  // Один раз, когда данные впервые показались на экране, — кнопки вкусов мягко подсвечиваются волной
  useEffect(() => {
    const el = infoRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Палец запускается, когда фото почти целиком на экране и страница на нём остановилась (0,6 с без прокрутки):
  // если блок пролетели мимо, подсказка не тратится. Один раз за сеанс; без анимаций — не показываем.
  useEffect(() => {
    const el = mediaRef.current
    if (!el || count < 2 || hintSeen() || reducedMotion() || !('IntersectionObserver' in window)) return
    let visible = false
    let timer = 0
    const arm = () => {
      clearTimeout(timer)
      if (!visible) return
      timer = window.setTimeout(() => {
        if (!visible || hintSeen()) return
        cleanup()
        markHintSeen()
        setHint((h) => (h === 'wait' ? 'play' : h))
      }, 600)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        arm()
      },
      { threshold: 0.7 },
    )
    // каждая прокрутка страницы откладывает старт — ждём, пока остановятся
    const onPageScroll = () => {
      if (visible) arm()
    }
    const cleanup = () => {
      clearTimeout(timer)
      io.disconnect()
      window.removeEventListener('scroll', onPageScroll)
    }
    io.observe(el)
    window.addEventListener('scroll', onPageScroll, { passive: true })
    return cleanup
  }, [count])

  return (
    <section className={`${styles.feat} dark-grain`} aria-labelledby={`${uid}-title`} aria-roledescription="karusel">
      <div className={`container ${styles.grid}`}>
        <p className={styles.caps} id={`${uid}-title`}>
          {num && <span className={styles.num}>{num}</span>} Hitlər
          <span className={styles.counter} aria-live="polite">
            {index + 1} / {count}
          </span>
        </p>

        <div ref={mediaRef} className={styles.media}>
          <div
            ref={trackRef}
            className={[styles.track, hint === 'play' && styles.peek].filter(Boolean).join(' ')}
            onScroll={onScroll}
          >
            {products.map((p, i) => (
              <Link
                key={p.slug}
                to={`/catalog/${p.slug}`}
                className={styles.slide}
                aria-label={`${i + 1} / ${count}: ${p.name}`}
                tabIndex={i === index ? 0 : -1}
              >
                <ProductImage product={p} eager={i === 0} large />
              </Link>
            ))}
          </div>
          <span className={styles.ribbon}>Hit</span>
          {hint === 'play' && <SwipeHint onEnd={() => setHint('done')} />}
        </div>

        {count > 1 && (
          <div className={styles.dots}>
            {products.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                className={styles.dot}
                aria-label={`${i + 1}: ${p.name}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
        )}

        <div ref={infoRef} className={styles.info}>
          {products.map((p, i) => (
            <Panel
              key={p.slug}
              product={p}
              from={i === index && prev !== null ? products[prev] : null}
              active={i === index}
              seen={seen}
              picked={i === index ? picked : null}
              onPick={setPicked}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
