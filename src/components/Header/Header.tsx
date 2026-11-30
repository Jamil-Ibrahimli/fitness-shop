import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { store } from '../../data/store'
import { navItems } from '../../lib/nav'
import { generalMessage, waLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../Icons/Icons'
import styles from './Header.module.css'

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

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
    <header className={[styles.header, open && styles.isOpen].filter(Boolean).join(' ')}>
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
          <a
            className={styles.waLink}
            href={waLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp-da bizə yazın"
          >
            <span className={styles.waIcon} aria-hidden="true">
              <WhatsAppIcon size={20} />
            </span>
            <span className={styles.waText}>Bizə yazın</span>
          </a>
        </nav>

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
