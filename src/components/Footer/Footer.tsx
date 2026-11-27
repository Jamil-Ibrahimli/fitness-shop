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
            <p className={styles.caps}>О магазине</p>
            <p className={styles.text}>{store.description}</p>
          </div>

          <nav className={styles.col} aria-label="Разделы сайта">
            <p className={styles.caps}>Разделы</p>
            <ul className={styles.list}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <p className={styles.caps}>Связь</p>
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
            © {year} {store.name}, {store.city}
          </span>
          <span>Информация на сайте — не медицинская рекомендация</span>
        </div>
      </div>
    </footer>
  )
}
