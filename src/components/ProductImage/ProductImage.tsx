import { useEffect, useRef, useState } from 'react'
import type { Product } from '../../data/types'
import { fullName } from '../../lib/product'
import styles from './ProductImage.module.css'

type Shape = 'jar' | 'bag' | 'bottle' | 'shaker' | 'loop'

function shapeFor(product: Product): Shape {
  if (product.category === 'gainer') return 'bag'
  if (product.category === 'health' || product.category === 'men') return 'bottle'
  if (product.category === 'accessories') return product.slug.includes('shaker') ? 'shaker' : 'loop'
  return 'jar'
}

function Silhouette({ shape }: { shape: Shape }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    vectorEffect: 'non-scaling-stroke' as const,
  }
  return (
    <svg className={styles.shape} viewBox="0 0 120 160" aria-hidden="true">
      {shape === 'jar' && (
        <g {...common}>
          <rect x="30" y="18" width="60" height="16" />
          <path d="M26 34h68v112H26z" />
          <rect className={styles.label} x="26" y="70" width="68" height="34" />
          <path d="M36 82h30M36 92h18" />
        </g>
      )}
      {shape === 'bag' && (
        <g {...common}>
          <path d="M30 22h60l6 124H24z" />
          <path d="M30 34h60" />
          <rect className={styles.label} x="27" y="72" width="66" height="36" />
          <path d="M38 84h30M38 95h20" />
        </g>
      )}
      {shape === 'bottle' && (
        <g {...common}>
          <rect x="44" y="26" width="32" height="14" />
          <path d="M38 40h44v20l4 6v80H34V66l4-6z" />
          <rect className={styles.label} x="34" y="84" width="52" height="30" />
          <ellipse cx="60" cy="99" rx="10" ry="5" />
        </g>
      )}
      {shape === 'shaker' && (
        <g {...common}>
          <path d="M40 16h40v18H40z" />
          <path d="M34 34h52l-6 112H40z" />
          <path d="M37 60h46M38 80h44M39 100h42" strokeDasharray="2 4" />
          <rect className={styles.label} x="40" y="112" width="40" height="12" />
        </g>
      )}
      {shape === 'loop' && (
        <g {...common}>
          <path d="M28 40c0-12 64-12 64 0v80c0 12-64 12-64 0z" />
          <path d="M40 46c0-6 40-6 40 0v68c0 6-40 6-40 0z" />
          <rect className={styles.label} x="52" y="70" width="16" height="20" />
        </g>
      )}
    </svg>
  )
}

interface Props {
  product: Product
  tone?: 'light' | 'dark'
  className?: string
  eager?: boolean
  /** Крупное фото (страница товара, хиты): на телефоне во всю ширину. Иначе — карточка каталога. */
  large?: boolean
}

/** /images/products/1111.avif → /images/products/sm/1111.avif (320 px, делает scripts/thumbs.mjs). */
function thumbOf(src: string): string | null {
  const m = /^(\/images\/products\/)([^/]+)\.\w+$/.exec(src)
  return m ? `${m[1]}sm/${m[2]}.avif` : null
}

export function ProductImage({ product, tone = 'light', className, eager, large = false }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const src = product.image
  const showImage = Boolean(src) && failedSrc !== src
  const loaded = showImage && loadedSrc === src
  const thumb = src ? thumbOf(src) : null
  // фото из готовой разметки могло загрузиться раньше, чем React «оживил» страницу, — onLoad тогда не придёт
  useEffect(() => {
    const img = imgRef.current
    if (img?.complete && img.naturalWidth > 0 && src) setLoadedSrc(src)
    // дальше показом управляет React: метка из index.html не должна «держать» фото другого товара
    else img?.parentElement?.removeAttribute('data-ready')
  }, [src])
  const sizes = large ? '(max-width: 699px) 100vw, 600px' : '(max-width: 699px) 42vw, (max-width: 1099px) 28vw, 300px'

  return (
    <div className={[styles.frame, styles[tone], loaded && styles.hasPhoto, className].filter(Boolean).join(' ')}>
      <div className={styles.placeholder} aria-hidden="true">
        <Silhouette shape={shapeFor(product)} />
        <span className={styles.foot}>{product.weight}</span>
      </div>
      {showImage && (
        <img
          ref={imgRef}
          data-photo=""
          className={[styles.img, loaded && styles.loaded].filter(Boolean).join(' ')}
          src={src}
          srcSet={thumb ? `${thumb} 320w, ${src} 600w` : undefined}
          sizes={thumb ? sizes : undefined}
          alt={fullName(product)}
          loading={eager ? 'eager' : 'lazy'}
          // главное фото страницы — качать раньше остальных картинок
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          onLoad={() => setLoadedSrc(src ?? null)}
          onError={() => setFailedSrc(src ?? null)}
        />
      )}
      {!showImage && <span className="visually-hidden">{fullName(product)}</span>}
    </div>
  )
}
