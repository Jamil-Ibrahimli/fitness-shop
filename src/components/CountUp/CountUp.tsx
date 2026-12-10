import { useEffect, useRef, useState } from 'react'
import { formatNumber } from '../../lib/format'

interface Props {
  value: number
  /** Знаков после запятой (для цены за порцию — 2). */
  decimals?: number
  /** Длительность счёта, мс. */
  duration?: number
  className?: string
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Число, которое «досчитывает» от 0 до значения, когда появляется на экране. Срабатывает один раз.
 * Без анимации, если в телефоне включено «уменьшить движение» или нет IntersectionObserver.
 */
export function CountUp({ value, decimals = 0, duration = 2800, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  // на сервере и при «оживлении» всегда 0, чтобы разметка совпала; без анимации — сразу итог в эффекте
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setCurrent(value))
      return () => cancelAnimationFrame(id)
    }
    let frame = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3) // плавное замедление в конце
          setCurrent(value * eased)
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value, duration])

  // всегда одинаковое число знаков после запятой (2,10, а не 2,1) — цифры не «прыгают» по ширине
  const format = (n: number) => {
    if (!decimals) return formatNumber(Math.round(n))
    const [int, dec] = n.toFixed(decimals).split('.')
    return `${formatNumber(Number(int))},${dec}`
  }

  return (
    <span ref={ref} className={className}>
      {/* для скринридеров — сразу итоговое число */}
      <span aria-hidden="true">{format(current)}</span>
      <span className="visually-hidden">{format(value)}</span>
    </span>
  )
}
