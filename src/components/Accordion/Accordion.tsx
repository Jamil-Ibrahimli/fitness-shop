import { useId, useState } from 'react'
import type { FaqItem } from '../../data/types'
import { PlusIcon } from '../Icons/Icons'
import styles from './Accordion.module.css'

export function Accordion({ items }: { items: FaqItem[] }) {
  const uid = useId()
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <ul className={styles.list}>
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const btnId = `${uid}-q${i}`
        const panelId = `${uid}-a${i}`
        return (
          <li key={item.q} className={[styles.item, isOpen && styles.open].filter(Boolean).join(' ')}>
            <h2 className={styles.heading}>
              <button
                type="button"
                id={btnId}
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span className={styles.num} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.q}>{item.q}</span>
                <PlusIcon size={22} className={styles.icon} />
              </button>
            </h2>
            <div id={panelId} role="region" aria-labelledby={btnId} className={styles.panel} inert={!isOpen}>
              <div className={styles.panelInner}>
                {item.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
