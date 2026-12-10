import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './Reveal.module.css'

const supported = () => typeof window !== 'undefined' && 'IntersectionObserver' in window

/**
 * Плавно «подплывает» снизу, когда блок появляется на экране при прокрутке. Срабатывает один раз.
 * Если браузер не умеет IntersectionObserver — блок просто сразу виден.
 */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  // На сервере и при «оживлении» блок одинаково скрыт; без IntersectionObserver показываем сразу в эффекте
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    if (!supported()) {
      const id = requestAnimationFrame(() => setShown(true))
      return () => cancelAnimationFrame(id)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      // Огромный верхний отступ: всё, что уже выше экрана (например, проскочили быстрым свайпом),
      // тоже считается показанным — невидимых «дыр» в списке не остаётся.
      { rootMargin: '100000px 0px -8% 0px', threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shown])

  return (
    <div ref={ref} className={[styles.reveal, shown && styles.shown].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}
