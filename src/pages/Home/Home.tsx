import { Link } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { ArrowIcon, WhatsAppIcon } from '../../components/Icons/Icons'
import { ProductBrowser } from '../../components/ProductBrowser/ProductBrowser'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { guides } from '../../data/guides'
import { products } from '../../data/products'
import { store } from '../../data/store'
import { calculate } from '../../lib/calories'
import { formatNumber, plural } from '../../lib/format'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Home.module.css'

const facts = ['Только оригинал', 'Доставка по Баку за день', 'Подберём под цель', 'Заказ в WhatsApp']

// Пример для блока калькулятора — считается той же формулой, что и на странице.
const example = calculate({ sex: 'male', age: 30, height: 180, weight: 80, activity: 'moderate', goal: 'maintain' })

export function Home() {
  usePageMeta(null, store.description)

  // Хиты: отмеченные isHit. Если таких нет — первые товары в наличии.
  const marked = products.filter((p) => p.isHit)
  const hits = (marked.length > 0 ? marked : products.filter((p) => p.status === 'in-stock')).slice(0, 5)

  // Цифра на первом экране: белок первого хита, у которого он заполнен.
  // Если ни у одного хита нет данных — показываем, сколько товаров в наличии (считается само).
  const spotlight = hits.find((p) => p.perServing?.protein !== undefined)
  const inStock = products.filter((p) => p.status === 'in-stock').length
  const preorder = products.filter((p) => p.status === 'preorder').length

  return (
    <>
      {/* ===== ТЕЛЕФОН: сразу товары ===== */}
      <div className={styles.mobile}>
        <section className={`container ${styles.mIntro}`} aria-labelledby="m-title">
          <h1 id="m-title" className={styles.mTitle}>
            Спортпит в {store.city}
            <span className={styles.dot}>.</span>
          </h1>
          <p className={styles.mText}>Только оригинал. Заказ в WhatsApp.</p>
        </section>

        <ProductBrowser simple />

        <nav className={`container ${styles.mLinks}`} aria-label="Полезное">
          <Link to="/guides">Гайды</Link>
          <Link to="/calculator">Калькулятор</Link>
          <Link to="/faq">Вопросы</Link>
        </nav>
      </div>

      {/* ===== ПЛАНШЕТ И КОМПЬЮТЕР: витрина ===== */}
      <div className={styles.desktop}>
        {/* ---------- Первый экран ---------- */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className="container">
            <div className={styles.heroTop}>
              <span className="caps">Спортивное питание · {store.city}</span>
              <span className={`caps ${styles.heroCount}`}>{products.length} позиций в каталоге</span>
            </div>

            <h1 id="hero-title" className={styles.heroTitle}>
              <span>Питание</span>
              <span className={styles.heroIndent}>под твою</span>
              <span>
                задачу<span className={styles.dot}>.</span>
              </span>
            </h1>

            <div className={styles.heroBottom}>
              <div className={styles.heroText}>
                <p className={styles.lead}>
                  Протеин, гейнер, креатин и всё для зала. Только оригинал — и честно скажем, если тебе что-то не
                  нужно.
                </p>
                <div className={styles.heroActions}>
                  <Button to="/catalog" size="l">
                    Каталог
                    <ArrowIcon />
                  </Button>
                  <a className={styles.textLink} href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={18} />
                    Подобрать в WhatsApp
                  </a>
                </div>
              </div>

              {spotlight?.perServing?.protein !== undefined ? (
                <Link to={`/catalog/${spotlight.slug}`} className={styles.spec}>
                  <span className={styles.specLabel}>Хит{spotlight.brand && ` · ${spotlight.brand}`}</span>
                  <span className={styles.specBig}>
                    {formatNumber(spotlight.perServing.protein)}
                    <small>г</small>
                  </span>
                  <span className={styles.specText}>белка в одной порции</span>
                  <span className={styles.specRow}>
                    <span>{spotlight.name}</span>
                    {spotlight.servings && <span>{spotlight.servings} порций</span>}
                  </span>
                </Link>
              ) : (
                inStock > 0 && (
                  <Link to="/catalog?stock=1" className={styles.spec}>
                    <span className={styles.specLabel}>Прямо сейчас</span>
                    <span className={styles.specBig}>{inStock}</span>
                    <span className={styles.specText}>{plural(inStock, ['товар', 'товара', 'товаров'])} в наличии</span>
                    <span className={styles.specRow}>
                      <span>{preorder > 0 ? `Ещё ${preorder} — под заказ` : 'Доставка по Баку'}</span>
                      <span>Смотреть →</span>
                    </span>
                  </Link>
                )
              )}
            </div>
          </div>

          <ul className={styles.facts} aria-label="Коротко о магазине">
            {facts.map((f, i) => (
              <li key={f}>
                <span className={styles.factNum}>{String(i + 1).padStart(2, '0')}</span>
                {f}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- 01 Хиты ---------- */}
        <section className={styles.section} aria-labelledby="hits-title">
          <div className="container">
            <SectionHead
              id="hits-title"
              num="01"
              label="Хиты"
              title="Что берут чаще всего"
              link={{ to: '/catalog', text: 'Весь каталог' }}
            />
            <div className={styles.hits}>
              {hits.map((p, i) => (
                <ProductCard key={p.slug} product={p} withShort={i === 0} className={i === 0 ? styles.hitMain : undefined} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 02 Калькулятор ---------- */}
        <section className={`${styles.calc} dark-grain`} aria-labelledby="calc-title">
          <div className={`container ${styles.calcGrid}`}>
            <div className={styles.calcHead}>
              <SectionHead id="calc-title" num="02" label="Калькулятор" title="Сколько тебе есть?" tone="dark" />
              <p className={styles.calcText}>
                Пол, возраст, рост, вес и сколько двигаешься. Через минуту знаешь свою норму калорий и белка — и
                понимаешь, нужен ли тебе протеин вообще.
              </p>
              <Button to="/calculator" variant="light" size="l">
                Посчитать свою норму
                <ArrowIcon />
              </Button>
            </div>

            <div className={styles.calcFigure} aria-hidden="true">
              <span className={styles.calcCaps}>Например: мужчина, 30 лет, 80 кг, 3–5 тренировок</span>
              <span className={styles.calcBig}>{formatNumber(example.target)}</span>
              <span className={styles.calcUnit}>ккал в день</span>
              <span className={styles.calcRule} />
              <span className={styles.calcProtein}>
                <b>
                  {example.proteinMin}–{example.proteinMax}
                </b>{' '}
                г белка
              </span>
            </div>
          </div>
        </section>

        {/* ---------- 03 Гайды ---------- */}
        <section className={styles.section} aria-labelledby="guides-title">
          <div className={`container ${styles.guidesGrid}`}>
            <div className={styles.guidesHead}>
              <SectionHead
                id="guides-title"
                num="03"
                label="Гайды"
                title="Коротко и без воды"
                link={{ to: '/guides', text: 'Все гайды' }}
              />
              <p className={styles.guidesNote}>Пять тем, про которые нас спрашивают каждую неделю. По 2–3 минуты на каждую.</p>
            </div>
            <ol className={styles.guideList}>
              {guides.map((g, i) => (
                <li key={g.slug}>
                  <Link to={`/guides/${g.slug}`} className={styles.guideRow}>
                    <span className={styles.guideNum}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={styles.guideTitle}>{g.title}</span>
                    <span className={styles.guideMeta}>{g.readMinutes} мин</span>
                    <ArrowIcon className={styles.guideArrow} />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 04 Подбор ---------- */}
        <section className={styles.help} aria-labelledby="help-title">
          <div className={`container ${styles.helpGrid}`}>
            <div className={styles.helpRail}>
              <span>04</span>
              <span>Подбор</span>
            </div>
            <h2 id="help-title" className={styles.helpTitle}>
              Не знаешь, что взять?
            </h2>
            <div className={styles.helpBody}>
              <p>
                Напиши цель, вес и примерный бюджет — подберём протеин, креатин или гейнер и честно скажем, если
                что-то тебе не нужно. {store.hours}.
              </p>
              <div className={styles.helpActions}>
                <Button href={waLink(generalMessage)} variant="dark" size="l" className={styles.helpBtn}>
                  <WhatsAppIcon size={20} />
                  Написать в WhatsApp
                </Button>
                <Link to="/faq" className={styles.helpLink}>
                  Частые вопросы
                  <ArrowIcon size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
