import { Link } from 'react-router-dom'
import { GuideIllustration } from '../../components/GuideIllustration/GuideIllustration'
import { ArrowIcon } from '../../components/Icons/Icons'
import { guides } from '../../data/guides'
import { usePageMeta } from '../../lib/usePageMeta'
import styles from './Guides.module.css'

const num = (i: number) => String(i + 1).padStart(2, '0')

export function Guides() {
  usePageMeta(
    'Гайды',
    'Короткие гайды про питание и спортпит: как худеть без голодовок, сколько белка нужно, протеин, гейнер, креатин.',
  )

  const [first, ...rest] = guides

  return (
    <>
      <section className={`container ${styles.head}`}>
        <p className={`caps ${styles.kicker}`}>
          <span className={styles.accent}>Гайды</span> · {guides.length} тем
        </p>
        <div className={styles.headGrid}>
          <h1 className={styles.title}>Гайды</h1>
          <p className={styles.intro}>
            Отвечаю на то, что спрашивают чаще всего. По пунктам, без воды — каждый читается за пару минут.
          </p>
        </div>
      </section>

      <section className="container" aria-label="Список гайдов">
        <Link to={`/guides/${first.slug}`} className={styles.featured}>
          <div className={styles.featuredArt}>
            <GuideIllustration kind={first.illustration} />
          </div>
          <div className={styles.featuredText}>
            <p className={styles.meta}>
              <span className={styles.num}>01</span>
              <span>{first.readMinutes} мин</span>
            </p>
            <h2 className={styles.featuredTitle}>{first.title}</h2>
            <p className={styles.lead}>{first.lead}</p>
            <span className={styles.more}>
              Читать
              <ArrowIcon size={16} />
            </span>
          </div>
        </Link>

        <ol className={styles.list} start={2}>
          {rest.map((g, i) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`} className={styles.row}>
                <span className={styles.rowNum}>{num(i + 1)}</span>
                <span className={styles.rowBody}>
                  <span className={styles.rowTitle}>{g.title}</span>
                  <span className={styles.rowLead}>{g.lead}</span>
                  <span className={styles.rowMin}>{g.readMinutes} мин</span>
                </span>
                <span className={styles.thumb}>
                  <GuideIllustration kind={g.illustration} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
