import { Link } from 'react-router-dom'
import { store } from '../../data/store'
import { navItems } from '../../lib/nav'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Footer.module.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="site-footer" className={`${styles.footer} dark-grain`}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.about}>
            <div className={styles.aboutHead}>
              <span className={styles.mark} aria-hidden="true">
                <img src="/images/logo-mark.webp" alt="" width="295" height="320" loading="lazy" decoding="async" />
              </span>
              <p className={styles.caps}>Mağaza haqqında</p>
            </div>
            <p className={styles.text}>{store.description}</p>
          </div>

          <nav className={styles.col} aria-label="Saytın bölmələri">
            <p className={styles.caps}>Bölmələr</p>
            <ul className={styles.list}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <p className={styles.caps}>Əlaqə</p>
            <ul className={styles.list}>
              <li>
                <a href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer">
                  WhatsApp · {store.phoneDisplay}
                </a>
              </li>
              {store.socials
                .filter((s) => s.label !== 'WhatsApp')
                .map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label} · {s.handle}
                    </a>
                  </li>
                ))}
            </ul>
            <p className={styles.hours}>{store.hours}</p>
          </div>
        </div>

        <p className={styles.wordmark} aria-hidden="true">
          {store.name}
          <span className={styles.sq} />
        </p>

        <div className={styles.bottom}>
          <span>
            © <span suppressHydrationWarning>{year}</span> {store.name}, {store.city}
          </span>
          <span>Saytdakı məlumat tibbi tövsiyə deyil</span>
        </div>
      </div>
    </footer>
  )
}
