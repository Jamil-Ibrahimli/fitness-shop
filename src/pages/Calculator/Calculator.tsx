import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon } from '../../components/Icons/Icons'
import {
  activityLevels,
  calculate,
  goals,
  type ActivityId,
  type CalcInput,
  type Goal,
  type Sex,
} from '../../lib/calories'
import { formatNumber } from '../../lib/format'
import { usePageMeta } from '../../lib/usePageMeta'
import styles from './Calculator.module.css'

type NumField = 'age' | 'height' | 'weight'

const limits: Record<NumField, { min: number; max: number; label: string; unit: string; placeholder: string }> = {
  age: { min: 14, max: 90, label: 'Yaş', unit: 'yaş', placeholder: '30' },
  height: { min: 120, max: 230, label: 'Boy', unit: 'sm', placeholder: '175' },
  weight: { min: 35, max: 250, label: 'Çəki', unit: 'kq', placeholder: '75' },
}

/** Пример дневного рациона для подсказки про белок. */
const foodExample = [
  { name: '3 yumurta', protein: 18 },
  { name: '150 q toyuq döşü', protein: 35 },
  { name: '200 q 5%-li kəsmik', protein: 34 },
]
const foodProtein = foodExample.reduce((sum, f) => sum + f.protein, 0)
const SHAKE_PROTEIN = 24

function shakesText(n: number): string {
  // в азербайджанском после числа существительное не меняется
  return `${n} porsiya`
}

function sameInput(a: CalcInput, b: CalcInput | null): boolean {
  return (
    b !== null &&
    a.sex === b.sex &&
    a.age === b.age &&
    a.height === b.height &&
    a.weight === b.weight &&
    a.activity === b.activity &&
    a.goal === b.goal
  )
}

function parse(value: string, field: NumField): number | null {
  const n = Number(value.replace(',', '.'))
  if (!value.trim() || !Number.isFinite(n)) return null
  const { min, max } = limits[field]
  return n >= min && n <= max ? n : null
}

export function Calculator() {
  usePageMeta(
    'Kalori və zülal kalkulyatoru',
    'Mifflin–San Jeor düsturu ilə kalori normanızı və arıqlamaq, çəkini saxlamaq və ya çəki yığmaq üçün zülal normanızı hesablayın.',
  )

  const uid = useId()
  const [sex, setSex] = useState<Sex>('male')
  const [values, setValues] = useState<Record<NumField, string>>({ age: '', height: '', weight: '' })
  const [activity, setActivity] = useState<ActivityId>('light')
  const [goal, setGoal] = useState<Goal>('maintain')
  const [touched, setTouched] = useState(false)
  const [blurred, setBlurred] = useState<Record<NumField, boolean>>({ age: false, height: false, weight: false })
  const resultRef = useRef<HTMLElement>(null)

  const parsed = {
    age: parse(values.age, 'age'),
    height: parse(values.height, 'height'),
    weight: parse(values.weight, 'weight'),
  }
  const current: CalcInput | null =
    parsed.age !== null && parsed.height !== null && parsed.weight !== null
      ? { sex, age: parsed.age, height: parsed.height, weight: parsed.weight, activity, goal }
      : null
  const valid = current !== null

  // Считаем только по кнопке: результат строится из данных на момент нажатия.
  const [submitted, setSubmitted] = useState<CalcInput | null>(null)
  const result = submitted ? calculate(submitted) : null
  const goalInfo = goals.find((g) => g.id === (submitted?.goal ?? goal))!
  const stale = submitted !== null && !sameInput(submitted, current)

  const missing = result ? Math.max(0, result.proteinMin - foodProtein) : 0
  const shakes = Math.ceil(missing / SHAKE_PROTEIN)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (current) {
      setSubmitted(current)
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      resultRef.current?.focus({ preventScroll: true })
    }
  }

  // Ошибку показываем, только когда человек ушёл с поля или нажал «Посчитать».
  const fieldError = (f: NumField) => {
    if (parsed[f] !== null) return null
    if (!touched && !(blurred[f] && values[f])) return null
    const { min, max } = limits[f]
    return `${min}–${max} arası rəqəm daxil edin`
  }

  return (
    <>
      <section className={`container ${styles.head}`}>
        <p className={`caps ${styles.kicker}`}>
          <span className={styles.accent}>Kalkulyator</span> · kalori və zülal
        </p>
        <div className={styles.headGrid}>
          <h1 className={styles.title}>Nə qədər yeməlisiniz</h1>
          <p className={styles.intro}>
            Altı sahə — və gündəlik kalori və zülal normanızı biləcəksiniz. Mifflin–San Jeor düsturu ilə
            hesablayırıq, köhnə cədvəllərdən daha dəqiqdir.
          </p>
        </div>
      </section>

      <div className={`container ${styles.layout}`}>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {/* Пол */}
          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              <span className={styles.step}>01</span> Cins
            </legend>
            <div className={styles.segment}>
              {(
                [
                  ['male', 'Kişi'],
                  ['female', 'Qadın'],
                ] as const
              ).map(([id, label]) => (
                <label key={id} className={styles.segOption}>
                  <input type="radio" name={`${uid}-sex`} checked={sex === id} onChange={() => setSex(id)} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Параметры */}
          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              <span className={styles.step}>02</span> Parametrlər
            </legend>
            <div className={styles.numbers}>
              {(Object.keys(limits) as NumField[]).map((f) => {
                const err = fieldError(f)
                const id = `${uid}-${f}`
                return (
                  <div key={f} className={styles.field}>
                    <label htmlFor={id} className={styles.fieldLabel}>
                      {limits[f].label}
                    </label>
                    <div className={[styles.inputWrap, err && styles.inputError].filter(Boolean).join(' ')}>
                      <input
                        id={id}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder={limits[f].placeholder}
                        value={values[f]}
                        aria-invalid={Boolean(err)}
                        aria-describedby={err ? `${id}-err` : undefined}
                        onChange={(e) => setValues((v) => ({ ...v, [f]: e.target.value.replace(/[^\d.,]/g, '') }))}
                        onBlur={() => setBlurred((b) => ({ ...b, [f]: true }))}
                      />
                      <span className={styles.unit} aria-hidden="true">
                        {limits[f].unit}
                      </span>
                    </div>
                    {err && (
                      <span id={`${id}-err`} className={styles.errText}>
                        {err}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </fieldset>

          {/* Активность */}
          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              <span className={styles.step}>03</span> Fəallıq
            </legend>
            <div className={styles.activity}>
              {activityLevels.map((a) => (
                <label key={a.id} className={styles.actOption}>
                  <input
                    type="radio"
                    name={`${uid}-act`}
                    checked={activity === a.id}
                    onChange={() => setActivity(a.id)}
                  />
                  <span className={styles.actBody}>
                    <span className={styles.actLabel}>{a.label}</span>
                    <span className={styles.actHint}>{a.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Цель */}
          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              <span className={styles.step}>04</span> Məqsəd
            </legend>
            <div className={`${styles.segment} ${styles.segment3}`}>
              {goals.map((g) => (
                <label key={g.id} className={styles.segOption}>
                  <input type="radio" name={`${uid}-goal`} checked={goal === g.id} onChange={() => setGoal(g.id)} />
                  <span>{g.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="submit" className={styles.submit}>
            Hesablayın
            <ArrowIcon />
          </button>
          {touched && !valid && (
            <p className={styles.formError} role="alert">
              Yaşı, boyu və çəkini yoxlayın — onlarsız hesablamaq olmur.
            </p>
          )}
        </form>

        {/* ---------- результат ---------- */}
        <section
          ref={resultRef}
          tabIndex={-1}
          className={`${styles.result} dark-grain`}
          aria-live="polite"
          aria-labelledby={`${uid}-res`}
        >
          <p id={`${uid}-res`} className={styles.resCaps}>
            Normanız{result && ` · ${goalInfo.label.toLocaleLowerCase('az')}`}
          </p>

          {result ? (
            <>
              {stale && (
                <p className={styles.resStale}>Məlumatlar dəyişib — yeniləmək üçün «Hesablayın» düyməsinə basın.</p>
              )}
              <p className={[styles.resBig, stale && styles.resDim].filter(Boolean).join(' ')}>
                <span className={styles.resValue}>{formatNumber(result.target)}</span>
                <span className={styles.resUnit}>kkal / gün</span>
              </p>
              <p className={styles.resNote}>{goalInfo.note}</p>

              <dl className={[styles.resTable, stale && styles.resDim].filter(Boolean).join(' ')}>
                <div>
                  <dt>Zülal</dt>
                  <dd>
                    <b>
                      {result.proteinMin}–{result.proteinMax}
                    </b>{' '}
                    q
                  </dd>
                </div>
                <div>
                  <dt>Çəkini saxlamaq</dt>
                  <dd>{formatNumber(result.maintenance)} kkal</dd>
                </div>
                <div>
                  <dt>Bazal mübadilə</dt>
                  <dd>{formatNumber(result.bmr)} kkal</dd>
                </div>
              </dl>
              <p className={styles.resSmall}>Zülal — hər kiloqram çəkiyə 1,6–2,2 q. Qalanını karbohidrat və yağlarla tamamlayın.</p>
            </>
          ) : (
            <>
              <p className={styles.resBig}>
                <span className={`${styles.resValue} ${styles.resEmpty}`}>—</span>
                <span className={styles.resUnit}>kkal / gün</span>
              </p>
              <p className={styles.resNote}>Sahələri doldurun və «Hesablayın» düyməsinə basın — nəticə burada görünəcək.</p>
            </>
          )}
        </section>
      </div>

      {/* ---------- подсказка про протеин ---------- */}
      <section className={`container ${styles.tip}`} aria-labelledby={`${uid}-tip`}>
        <div className={styles.tipGrid}>
          <h2 id={`${uid}-tip`} className={styles.tipTitle}>
            Zülalı necə tamamlamalı
          </h2>
          <div className={styles.tipBody}>
            <p>
              Adi gün: {foodExample.map((f) => `${f.name} (${f.protein} q)`).join(', ')} — təxminən{' '}
              {foodProtein} q zülal.
              {result &&
                (missing > 0
                  ? ` Normanıza təxminən ${missing} q çatmır — bu, ${shakesText(shakes)} proteindir (hər biri ${SHAKE_PROTEIN} q).`
                  : ' Normanızı adi yeməklə ödəmək olar — protein burada sadəcə rahatlıq üçündür.')}
            </p>
            <p>
              Protein mütləq lazım olan əlavə deyil — yemək çatmayanda və ya bişirməyə vaxt olmayanda zülalı
              tamamlamağın rahat yoludur.
            </p>
            <Link to="/catalog?cat=protein" className={styles.tipLink}>
              Kataloqda protein
              <ArrowIcon size={16} />
            </Link>
          </div>
        </div>
        <p className={styles.disclaimer}>
          Bu, düstura əsaslanan istiqamətdir, tibbi tövsiyə deyil. Xəstəlik, hamiləlik və yeniyetməlik dövründə
          əvvəlcə həkimlə məsləhətləşin.
        </p>
      </section>
    </>
  )
}
