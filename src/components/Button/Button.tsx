import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'primary' | 'dark' | 'outline' | 'light'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  size?: 'm' | 'l'
  block?: boolean
  className?: string
}

type Props = BaseProps &
  (
    | { to: string; href?: never; onClick?: never; type?: never }
    | { href: string; to?: never; onClick?: never; type?: never }
    | { onClick?: () => void; type?: 'button' | 'submit'; to?: never; href?: never }
  )

export function Button(props: Props) {
  const { children, variant = 'primary', size = 'm', block, className } = props
  const cls = [styles.btn, styles[variant], styles[size], block && styles.block, className]
    .filter(Boolean)
    .join(' ')

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls}>
        {children}
      </Link>
    )
  }
  if (props.href !== undefined) {
    const external = props.href.startsWith('http')
    return (
      <a
        href={props.href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <button type={props.type ?? 'button'} onClick={props.onClick} className={cls}>
      {children}
    </button>
  )
}
