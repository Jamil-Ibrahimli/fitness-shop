import { useId } from 'react'
import type { ProductVariants } from '../../data/types'
import styles from './VariantPicker.module.css'

interface Props {
  variants: ProductVariants
  value: string | null
  onChange: (value: string) => void
  error?: string | null
}

export function VariantPicker({ variants, value, onChange, error }: Props) {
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
      <div className={styles.options}>
        {variants.values.map((v) => (
          <label key={v} className={styles.option}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
            <span>{v}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </fieldset>
  )
}
