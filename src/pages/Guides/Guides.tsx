import { Link } from 'react-router-dom'
import { GuideIllustration } from '../../components/GuideIllustration/GuideIllustration'
import { ArrowIcon } from '../../components/Icons/Icons'
import { guides } from '../../data/guides'
import { usePageMeta } from '../../lib/usePageMeta'
import styles from './Guides.module.css'

const num = (i: number) => String(i + 1).padStart(2, '0')

export function Guides() {
  usePageMeta(
    'Bələdçilər',
    'Qidalanma və idman qidası haqqında qısa bələdçilər: aclıqsız arıqlamaq, nə qədər zülal lazımdır, protein, geyner, kreatin.',
  )

  const [first, ...rest] = guides

  return (
    <>
      <section className={`container ${styles.head}`}>
        <p className={`caps ${styles.kicker}`}>
          <span className={styles.accent}>Bələdçilər</span> · {guides.length} mövzu
        </p>
        <div className={styles.headGrid}>
          <h1 className={styles.title}>Bələdçilər</h1>
          <p className={styles.intro}>
            Ən çox verilən sualların cavabları. Bənd-bənd, artıq söz olmadan — hər biri bir-iki dəqiqəyə oxunur.
          </p>
        </div>
      </section>

      <section className="container" aria-label="Bələdçilərin siyahısı">
        <Link to={`/guides/${first.slug}`} className={styles.featured}>
          <div className={styles.featuredArt}>
            <GuideIllustration kind={first.illustration} />
          </div>
          <div className={styles.featuredText}>
            <p className={styles.meta}>
              <span className={styles.num}>01</span>
              <span>{first.readMinutes} dəq</span>
            </p>
            <h2 className={styles.featuredTitle}>{first.title}</h2>
            <p className={styles.lead}>{first.lead}</p>
            <span className={styles.more}>
              Oxuyun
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
                  <span className={styles.rowMin}>{g.readMinutes} dəq</span>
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
