import { Button } from '../../components/Button/Button'
import { ArrowIcon } from '../../components/Icons/Icons'
import { usePageMeta } from '../../lib/usePageMeta'
import styles from './NotFound.module.css'

export function NotFound() {
  usePageMeta('Страница не найдена', 'Такой страницы нет. Загляни в каталог или на главную.')

  return (
    <section className={`container ${styles.wrap}`}>
      <p className="caps">Ошибка 404</p>
      <h1 className={styles.big}>404</h1>
      <p className={styles.text}>Такой страницы нет. Возможно, товар убрали или ссылка с опечаткой.</p>
      <div className={styles.actions}>
        <Button to="/catalog">
          В каталог
          <ArrowIcon />
        </Button>
        <Button to="/" variant="outline">
          На главную
        </Button>
      </div>
    </section>
  )
}
