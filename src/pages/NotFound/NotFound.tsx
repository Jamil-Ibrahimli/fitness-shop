import { Button } from '../../components/Button/Button'
import { ArrowIcon } from '../../components/Icons/Icons'
import { usePageMeta } from '../../lib/usePageMeta'
import styles from './NotFound.module.css'

export function NotFound() {
  usePageMeta('Səhifə tapılmadı', 'Belə səhifə yoxdur. Kataloqa və ya ana səhifəyə keçin.')

  return (
    <section className={`container ${styles.wrap}`}>
      <p className="caps">Xəta 404</p>
      <h1 className={styles.big}>404</h1>
      <p className={styles.text}>Belə səhifə yoxdur. Ola bilsin, məhsul silinib və ya linkdə səhv var.</p>
      <div className={styles.actions}>
        <Button to="/catalog">
          Kataloqa
          <ArrowIcon />
        </Button>
        <Button to="/" variant="outline">
          Ana səhifəyə
        </Button>
      </div>
    </section>
  )
}
