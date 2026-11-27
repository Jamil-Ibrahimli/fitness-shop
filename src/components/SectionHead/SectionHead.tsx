import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon } from '../Icons/Icons'
import styles from './SectionHead.module.css'

interface Props {
  num: string
  label: string
  title: ReactNode
  link?: { to: string; text: string }
  tone?: 'light' | 'dark'
  id?: string
}

export function SectionHead({ num, label, title, link, tone = 'light', id }: Props) {
  return (
    <header className={[styles.head, styles[tone]].join(' ')}>
      <div className={styles.rail}>
        <span className={styles.num}>{num}</span>
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.main}>
        <h2 className={styles.title} id={id}>
          {title}
        </h2>
        {link && (
          <Link to={link.to} className={styles.link}>
            {link.text}
            <ArrowIcon size={16} />
          </Link>
        )}
      </div>
    </header>
  )
}
