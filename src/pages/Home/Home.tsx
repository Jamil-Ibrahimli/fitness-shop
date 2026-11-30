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
import { formatNumber } from '../../lib/format'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Home.module.css'

const facts = ['Yalnız orijinal', 'Bakıda gün ərzində çatdırılma', 'Məqsədinizə görə seçirik', 'Sifariş WhatsApp-da']

// Пример для блока калькулятора — считается той же формулой, что и на странице.
const example = calculate({ sex: 'male', age: 30, height: 180, weight: 80, activity: 'moderate', goal: 'maintain' })

export function Home() {
  usePageMeta(null, store.description)

  // Хиты: отмеченные isHit. Если таких нет — первые товары в наличии.
  const marked = products.filter((p) => p.isHit)
  const hits = (marked.length > 0 ? marked : products.filter((p) => p.status === 'in-stock')).slice(0, 5)

  return (
    <>
      {/* ===== ТЕЛЕФОН: сразу товары ===== */}
      <div className={styles.mobile}>
        {/* баннер: картинка зала + текст поверх */}
        <section className={styles.mBanner} aria-labelledby="m-title">
          <img className={styles.bannerImg} src="/images/banner/hero-mobile.webp" alt="" width="800" height="729" />
          <div className={`container ${styles.mIntro}`}>
            <h1 id="m-title" className={styles.mTitle}>
              İdman qidası
              <span className={styles.dot}>.</span>
            </h1>
            <p className={styles.mText}>Yalnız orijinal. Sifariş WhatsApp-da.</p>
            {/* та же кнопка, что на компьютере в первом экране */}
            <Button to="/catalog" size="l" className={styles.mCatalog}>
              Kataloq
              <ArrowIcon />
            </Button>
          </div>
        </section>

        <ProductBrowser simple />

        <nav className={`container ${styles.mLinks}`} aria-label="Faydalı">
          <Link to="/guides">Bələdçilər</Link>
          <Link to="/calculator">Kalkulyator</Link>
          <Link to="/faq">Suallar</Link>
        </nav>
      </div>

      {/* ===== ПЛАНШЕТ И КОМПЬЮТЕР: витрина ===== */}
      <div className={styles.desktop}>
        {/* ---------- Первый экран ---------- */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.banner}>
            <img className={styles.bannerImg} src="/images/banner/hero-wide.webp" alt="" width="1600" height="900" />
            <div className="container">
              <div className={styles.heroTop}>
                <span className="caps">İdman qidası · {store.city}</span>
                <span className={`caps ${styles.heroCount}`}>Kataloqda {products.length} məhsul</span>
              </div>

              <h1 id="hero-title" className={styles.heroTitle}>
                <span>Orijinal</span>
                <span className={styles.heroIndent}>idman</span>
                <span>
                  qidası<span className={styles.dot}>.</span>
                </span>
              </h1>

              <div className={styles.heroBottom}>
                <div className={styles.heroText}>
                  <p className={styles.lead}>
                    Protein, geyner, kreatin və zal üçün hər şey. Yalnız orijinal — sizə nəyin lazım olmadığını da
                    açıq deyərik.
                  </p>
                  <div className={styles.heroActions}>
                    <Button to="/catalog" size="l">
                      Kataloq
                      <ArrowIcon />
                    </Button>
                    <a className={styles.textLink} href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon size={18} />
                      WhatsApp-da məsləhət alın
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ul className={styles.facts} aria-label="Mağaza haqqında qısaca">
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
              label="Hitlər"
              title="Ən çox alınanlar"
              link={{ to: '/catalog', text: 'Bütün kataloq' }}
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
              <SectionHead id="calc-title" num="02" label="Kalkulyator" title="Nə qədər yeməlisiniz?" tone="dark" />
              <p className={styles.calcText}>
                Cins, yaş, boy, çəki və fəallıq. Bir dəqiqəyə gündəlik kalori və zülal normanızı biləcək, proteinin
                sizə ümumiyyətlə lazım olub-olmadığını anlayacaqsınız.
              </p>
              <Button to="/calculator" variant="light" size="l">
                Normanı hesablayın
                <ArrowIcon />
              </Button>
            </div>

            <div className={styles.calcFigure} aria-hidden="true">
              <span className={styles.calcCaps}>Məsələn: kişi, 30 yaş, 80 kq, həftədə 3–5 məşq</span>
              <span className={styles.calcBig}>{formatNumber(example.target)}</span>
              <span className={styles.calcUnit}>kkal / gün</span>
              <span className={styles.calcRule} />
              <span className={styles.calcProtein}>
                <b>
                  {example.proteinMin}–{example.proteinMax}
                </b>{' '}
                q zülal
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
                label="Bələdçilər"
                title="Qısa və konkret"
                link={{ to: '/guides', text: 'Bütün bələdçilər' }}
              />
              <p className={styles.guidesNote}>Hər həftə soruşulan beş mövzu. Hər biri 2–3 dəqiqəlik oxudur.</p>
            </div>
            <ol className={styles.guideList}>
              {guides.map((g, i) => (
                <li key={g.slug}>
                  <Link to={`/guides/${g.slug}`} className={styles.guideRow}>
                    <span className={styles.guideNum}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={styles.guideTitle}>{g.title}</span>
                    <span className={styles.guideMeta}>{g.readMinutes} dəq</span>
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
              <span>Seçim</span>
            </div>
            <h2 id="help-title" className={styles.helpTitle}>
              Nə alacağınızı bilmirsiniz?
            </h2>
            <div className={styles.helpBody}>
              <p>
                Məqsədinizi, çəkinizi və təxmini büdcənizi yazın — protein, kreatin və ya geyner seçək, lazım
                olmayanı da açıq deyək. {store.hours}.
              </p>
              <div className={styles.helpActions}>
                <Button href={waLink(generalMessage)} variant="dark" size="l" className={styles.helpBtn}>
                  <WhatsAppIcon size={20} />
                  WhatsApp-da yazın
                </Button>
                <Link to="/faq" className={styles.helpLink}>
                  Tez-tez verilən suallar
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
