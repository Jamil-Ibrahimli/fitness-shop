import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { store } from '../../data/store'
import { navItems } from '../../lib/nav'
import { generalMessage, waLink } from '../../lib/whatsapp'
import { useCart } from '../../lib/cart'
import { useIsDesktop } from '../../lib/useIsDesktop'
import { CartIcon, WhatsAppIcon } from '../Icons/Icons'
import styles from './Header.module.css'

export function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useCart()
  const close = () => setOpen(false)
  // шапка уезжает вверх при прокрутке вниз и возвращается при прокрутке вверх
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        const delta = y - lastY
        if (y < 80) setHidden(false) // у самого верха всегда видна
        else if (delta > 6) setHidden(true) // вниз — прячем
        else if (delta < -6) setHidden(false) // вверх — показываем
        if (Math.abs(delta) > 6 || y < 80) lastY = y
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  // номер WhatsApp на компьютере: открыт / закрыт. Закрывается кликом мимо или клавишей Esc
  const [waOpen, setWaOpen] = useState(false)
  const waRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!waOpen) return
    const onDown = (e: PointerEvent) => {
      if (!waRef.current?.contains(e.target as Node)) setWaOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWaOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [waOpen])

  // на компьютере шапка закреплена и не прячется; на телефоне открытое меню её тоже не прячет
  const isDesktop = useIsDesktop()
  const isHidden = hidden && !open && !isDesktop

  // липкие блоки страницы (фильтры каталога и т.п.) поднимаются вместе с шапкой
  useEffect(() => {
    document.documentElement.classList.toggle('header-hidden', isHidden)
  }, [isHidden])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={[styles.header, open && styles.isOpen, isHidden && styles.isHidden].filter(Boolean).join(' ')}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.logo} onClick={close} aria-label={`${store.name} — ana səhifə`}>
          <img className={styles.logoMark} src="/images/logo-header.webp" alt="" width="122" height="132" />
          <span className={styles.logoText}>
            <span className={styles.logoWord}>
              {store.logoParts ? (
                <>
                  <span className={styles.logoMain}>{store.logoParts[0]}</span>
                  <span className={styles.logoRest}>{store.logoParts[1]}</span>
                </>
              ) : (
                store.name
              )}
            </span>
            <span className={styles.logoSub} aria-hidden="true">
              idman qidası · {store.city.toLocaleLowerCase('az')}
            </span>
          </span>
        </Link>

        <div className={styles.right}>
          <nav className={styles.desktopNav} aria-label="Əsas menyu">
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => [styles.navLink, isActive && styles.active].filter(Boolean).join(' ')}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {/* на компьютере WhatsApp есть не у всех: по нажатию на значок сбоку выезжает номер — его набирают с телефона */}
            <div
              ref={waRef}
              className={[styles.wa, waOpen && styles.waOpen].filter(Boolean).join(' ')}
              onMouseLeave={() => setWaOpen(false)}
            >
              <div className={styles.waReveal} id="hdr-wa-number" aria-hidden={!waOpen}>
                <div className={styles.waNumber}>
                  <small>Əlaqə</small>
                  <b>{store.phoneDisplay}</b>
                </div>
              </div>
              <button
                type="button"
                className={styles.waToggle}
                aria-expanded={waOpen}
                aria-controls="hdr-wa-number"
                aria-label={waOpen ? 'WhatsApp nömrəsini gizlədin' : 'WhatsApp nömrəsini göstərin'}
                title={waOpen ? undefined : 'WhatsApp nömrəsi'}
                onClick={() => setWaOpen((v) => !v)}
              >
                <WhatsAppIcon size={22} />
              </button>
            </div>
          </nav>

          {/* корзина: значок с количеством, на телефоне и компьютере */}
          <NavLink
            to="/sebet"
            onClick={close}
            className={({ isActive }) => [styles.cart, isActive && styles.cartActive].filter(Boolean).join(' ')}
            aria-label={count > 0 ? `Səbət, ${count} məhsul` : 'Səbət, boş'}
          >
            <span className={styles.cartIcon} aria-hidden="true">
              <CartIcon size={20} />
            </span>
            {count > 0 && (
              <span key={count} className={styles.cartCount} aria-hidden="true">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? 'Bağla' : 'Menyu'}</span>
            <span className={styles.burger} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`${styles.panel} dark-grain`} hidden={!open}>
        <nav className="container" aria-label="Mobil menyu">
          <ol className={styles.panelList}>
            <li>
              <NavLink to="/" end onClick={close} className={styles.panelLink}>
                <span className={styles.panelNum}>00</span>Ana səhifə
              </NavLink>
            </li>
            {navItems.map((item, i) => (
              <li key={item.to}>
                <NavLink to={item.to} onClick={close} className={styles.panelLink}>
                  <span className={styles.panelNum}>{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ol>
          <div className={styles.panelFoot}>
            <a className={styles.panelWa} href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} />
              WhatsApp-da yazın
            </a>
            <p className={styles.panelHours}>{store.hours}</p>
          </div>
        </nav>
      </div>
    </header>
  )
}
