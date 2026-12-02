import { useId } from 'react'
import type { ProductVariants } from '../../data/types'
import { flavorColor } from '../../lib/flavor'
import styles from './VariantPicker.module.css'

interface Props {
  variants: ProductVariants
  value: string | null
  onChange: (value: string) => void
  error?: string | null
  /** Номер попытки: растёт при каждом нажатии без выбора — кнопки вкусов каждый раз «встряхиваются». */
  attempt?: number
}

export function VariantPicker({ variants, value, onChange, error, attempt = 0 }: Props) {
  const name = useId()
  const errorId = `${name}-error`
  const legend = variants.label.charAt(0).toUpperCase() + variants.label.slice(1)

  return (
    <fieldset
      className={[styles.group, error && styles.hasError].filter(Boolean).join(' ')}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className={styles.legend}>
        {legend}
        {value && <span className={styles.current}> — {value}</span>}
      </legend>
      <div key={attempt} className={[styles.options, error && attempt > 0 && styles.shake].filter(Boolean).join(' ')}>
        {variants.values.map((v) => (
          <label key={v} className={styles.option}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
            <span>
              {/* цветной кружок: шоколад — коричневый, ваниль — кремовый и т.д. */}
              <i className={styles.swatch} style={{ background: flavorColor(v) }} aria-hidden="true" />
              {v}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          <span className={styles.errorIcon} aria-hidden="true">
            !
          </span>
          {error}
        </p>
      )}
    </fieldset>
  )
}
