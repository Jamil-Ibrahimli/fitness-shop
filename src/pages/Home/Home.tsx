import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { CountUp } from '../../components/CountUp/CountUp'
import { Featured } from '../../components/Featured/Featured'
import { ArrowIcon, WhatsAppIcon } from '../../components/Icons/Icons'
import { ProductBrowser } from '../../components/ProductBrowser/ProductBrowser'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { Reveal } from '../../components/Reveal/Reveal'
import { SectionHead } from '../../components/SectionHead/SectionHead'
import { guides } from '../../data/guides'
import { categories, hits, products } from '../../data/products'
import { store } from '../../data/store'
import type { CategoryId } from '../../data/types'
import { calculate } from '../../lib/calories'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Home.module.css'

const facts = ['Yalnız orijinal', 'Bakıda gün ərzində çatdırılma', 'Məqsədinizə görə seçirik', 'Sifariş WhatsApp-da']

const steps = [
  { title: 'Məhsulu seçin', text: 'Kataloqa baxın və ya bizə yazın — məqsədinizə görə seçməyə kömək edək.' },
  { title: 'WhatsApp-da yazın', text: '«Sifariş edin» düyməsinə basın — hazır mesaj açılacaq, sadəcə göndərin.' },
  { title: 'Kuryer gətirir', text: 'Bakı daxilində gün ərzində çatdırırıq. Ödəniş təhvil zamanı.' },
]

// Пример для блока калькулятора — считается той же формулой, что и на странице.
const example = calculate({ sex: 'male', age: 30, height: 180, weight: 80, activity: 'moderate', goal: 'maintain' })

/** Прозрачный пиксель: подставляется вместо баннера, который на этом экране не показывается. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="

export function Home() {
  usePageMeta(null, store.description)

  // Категория в списке товаров на телефоне — её выбирают и плитки, и кнопки над списком
  const [cat, setCat] = useState<CategoryId | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  // Компьютер: хиты лежат под баннером и стоят на месте, пока баннер уезжает вверх (CSS .stage/.under).
  // Для этого CSS нужна высота баннера — она зависит от ширины экрана, поэтому меряем.
  useEffect(() => {
    const stage = stageRef.current
    const hero = heroRef.current
    if (!stage || !hero || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => stage.style.setProperty('--hero-h', `${hero.offsetHeight}px`))
    ro.observe(hero)
    return () => ro.disconnect()
  }, [])
  const usedCategories = categories.filter((c) => products.some((p) => p.category === c.id))
  const pickCategory = (id: CategoryId) => {
    setCat(id)
    document.getElementById('m-list-head')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      {/* ===== ТЕЛЕФОН: сразу товары ===== */}
      <div className={styles.mobile}>
        {/* баннер: картинка зала + текст поверх */}
        <section className={styles.mBanner} aria-labelledby="m-title">
          {/* на компьютере вместо этой картинки — пустой пиксель: скрытая через CSS картинка всё равно скачивалась бы */}
          <picture>
            <source media="(min-width: 700px)" srcSet={BLANK} />
            <img className={styles.bannerImg} src="/images/banner/hero-mobile.webp" alt="" width="800" height="729" fetchPriority="high" />
          </picture>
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

        {/* 1. Плитки категорий: выбирают категорию в списке ниже и прокручивают к нему */}
        <Reveal>
          <section className={`container ${styles.mSection}`} aria-labelledby="m-cats">
            <h2 id="m-cats" className={styles.mCaps}>
              <span className={styles.mNum}>01</span> Kateqoriyalar
            </h2>
            <div className={styles.tiles}>
              {usedCategories.map((c) => {
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={styles.tile}
                    aria-pressed={cat === c.id}
                    aria-label={c.label}
                    onClick={() => pickCategory(c.id)}
                  >
                    <img
                      className={styles.tileIcon}
                      src={`/images/categories/${c.id}.webp`}
                      alt=""
                      width="56"
                      height="56"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={styles.tileLabel} aria-hidden="true">
                      {c.short ?? c.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        </Reveal>

        {/* 2. Хиты: листается фото, данные под ним меняются на месте */}
        {hits.length > 0 && (
          <Reveal>
            <Featured products={hits} num="02" />
          </Reveal>
        )}

        {/* Товары (каждая карточка подплывает сама) */}
        <h2 id="m-list-head" className={`container ${styles.mCaps} ${styles.mListHead}`}>
          <span className={styles.mNum}>03</span> Bütün məhsullar
        </h2>
        <ProductBrowser simple id="m-products" category={cat} onCategoryChange={setCat} />

        {/* 3. Как заказать */}
        <Reveal>
          <section className={`container ${styles.mSection}`} aria-labelledby="m-steps">
            <h2 id="m-steps" className={styles.mCaps}>
              <span className={styles.mNum}>04</span> Necə sifariş etməli
            </h2>
            <ol className={styles.steps}>
              {steps.map((s, i) => (
                <li key={s.title} className={styles.step}>
                  <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.stepBody}>
                    <span className={styles.stepTitle}>{s.title}</span>
                    <span className={styles.stepText}>{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.stepsNote}>Ön ödəniş yoxdur · Ödəniş təhvil zamanı</p>
          </section>
        </Reveal>

        <Reveal>
          <nav className={`container ${styles.mLinks}`} aria-label="Faydalı">
            <Link to="/guides">Bələdçilər</Link>
            <Link to="/calculator">Kalkulyator</Link>
            <Link to="/faq">Suallar</Link>
          </nav>
        </Reveal>
      </div>

      {/* ===== ПЛАНШЕТ И КОМПЬЮТЕР: витрина ===== */}
      <div className={styles.desktop}>
        {/* ---------- Первый экран + хиты под ним (на компьютере баннер уезжает и открывает хиты) ---------- */}
        <div ref={stageRef} className={styles.stage}>
        <section ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.banner}>
            {/* на телефоне — пустой пиксель вместо широкой картинки */}
            <picture>
              <source media="(max-width: 699px)" srcSet={BLANK} />
              <img className={styles.bannerImg} src="/images/banner/hero-wide.webp" alt="" width="1600" height="900" fetchPriority="high" />
            </picture>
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
                    <span className={styles.heroPhone}>
                      və ya nömrə: <b>{store.phoneDisplay}</b>
                    </span>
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
        <div className={styles.under}>
        <Reveal>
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
                  <ProductCard key={p.slug} product={p} withShort={i === 0} big={i === 0} className={i === 0 ? styles.hitMain : undefined} />
                ))}
              </div>
            </div>
          </section>
        </Reveal>
        </div>
        </div>

        {/* ---------- 02 Калькулятор ---------- */}
        <Reveal>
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
                <CountUp value={example.target} className={styles.calcBig} />
                <span className={styles.calcUnit}>kkal / gün</span>
                <span className={styles.calcRule} />
                <span className={styles.calcProtein}>
                  <b>
                    <CountUp value={example.proteinMin} />–<CountUp value={example.proteinMax} />
                  </b>{' '}
                  q zülal
                </span>
              </div>
            </div>
          </section>
        </Reveal>

        {/* ---------- 03 Гайды ---------- */}
        <Reveal>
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
        </Reveal>

        {/* ---------- 04 Подбор ---------- */}
        <Reveal>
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
                <p className={styles.helpPhone}>
                  və ya nömrə: <b>{store.phoneDisplay}</b>
                </p>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </>
  )
}
