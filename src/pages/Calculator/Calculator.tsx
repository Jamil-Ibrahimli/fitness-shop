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
  age: { min: 14, max: 90, label: 'Возраст', unit: 'лет', placeholder: '30' },
  height: { min: 120, max: 230, label: 'Рост', unit: 'см', placeholder: '175' },
  weight: { min: 35, max: 250, label: 'Вес', unit: 'кг', placeholder: '75' },
}

/** Пример дневного рациона для подсказки про белок. */
const foodExample = [
  { name: '3 яйца', protein: 18 },
  { name: '150 г куриной грудки', protein: 35 },
  { name: '200 г творога 5%', protein: 34 },
]
const foodProtein = foodExample.reduce((sum, f) => sum + f.protein, 0)
const SHAKE_PROTEIN = 24

function shakesText(n: number): string {
  if (n === 1) return 'один шейк'
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} шейка`
  return `${n} шейков`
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
    'Калькулятор калорий и белка',
    'Посчитай норму калорий по формуле Миффлина–Сан Жеора и норму белка для похудения, поддержания или набора массы.',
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
    return `Введи число от ${min} до ${max}`
  }

  return (
    <>
      <section className={`container ${styles.head}`}>
        <p className={`caps ${styles.kicker}`}>
          <span className={styles.accent}>Калькулятор</span> · калории и белок
        </p>
        <div className={styles.headGrid}>
          <h1 className={styles.title}>Сколько тебе есть</h1>
          <p className={styles.intro}>
            Шесть полей — и ты знаешь свою норму калорий и белка на день. Считаем по формуле Миффлина–Сан Жеора, она
            точнее старых таблиц.
          </p>
        </div>
      </section>

      <div className={`container ${styles.layout}`}>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {/* Пол */}
          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              <span className={styles.step}>01</span> Пол
            </legend>
            <div className={styles.segment}>
              {(
                [
                  ['male', 'Мужской'],
                  ['female', 'Женский'],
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
              <span className={styles.step}>02</span> Параметры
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
              <span className={styles.step}>03</span> Активность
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
              <span className={styles.step}>04</span> Цель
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
            Посчитать
            <ArrowIcon />
          </button>
          {touched && !valid && (
            <p className={styles.formError} role="alert">
              Проверь возраст, рост и вес — без них не посчитать.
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
            Твоя норма{result && ` · ${goalInfo.label.toLowerCase()}`}
          </p>

          {result ? (
            <>
              {stale && (
                <p className={styles.resStale}>Данные изменились — нажми «Посчитать», чтобы обновить.</p>
              )}
              <p className={[styles.resBig, stale && styles.resDim].filter(Boolean).join(' ')}>
                <span className={styles.resValue}>{formatNumber(result.target)}</span>
                <span className={styles.resUnit}>ккал в день</span>
              </p>
              <p className={styles.resNote}>{goalInfo.note}</p>

              <dl className={[styles.resTable, stale && styles.resDim].filter(Boolean).join(' ')}>
                <div>
                  <dt>Белок</dt>
                  <dd>
                    <b>
                      {result.proteinMin}–{result.proteinMax}
                    </b>{' '}
                    г
                  </dd>
                </div>
                <div>
                  <dt>Поддержание веса</dt>
                  <dd>{formatNumber(result.maintenance)} ккал</dd>
                </div>
                <div>
                  <dt>Базовый обмен</dt>
                  <dd>{formatNumber(result.bmr)} ккал</dd>
                </div>
              </dl>
              <p className={styles.resSmall}>Белок — 1,6–2,2 г на килограмм веса. Остальное добирай углеводами и жирами.</p>
            </>
          ) : (
            <>
              <p className={styles.resBig}>
                <span className={`${styles.resValue} ${styles.resEmpty}`}>—</span>
                <span className={styles.resUnit}>ккал в день</span>
              </p>
              <p className={styles.resNote}>Заполни поля и нажми «Посчитать» — результат появится здесь.</p>
            </>
          )}
        </section>
      </div>

      {/* ---------- подсказка про протеин ---------- */}
      <section className={`container ${styles.tip}`} aria-labelledby={`${uid}-tip`}>
        <div className={styles.tipGrid}>
          <h2 id={`${uid}-tip`} className={styles.tipTitle}>
            Как добрать белок
          </h2>
          <div className={styles.tipBody}>
            <p>
              Обычный день: {foodExample.map((f) => `${f.name} (${f.protein} г)`).join(', ')} — это около{' '}
              {foodProtein} г белка.
              {result &&
                (missing > 0
                  ? ` До твоей нормы не хватает примерно ${missing} г — это ${shakesText(shakes)} протеина по ${SHAKE_PROTEIN} г.`
                  : ' Твою норму можно закрыть обычной едой — протеин тут просто для удобства.')}
            </p>
            <p>
              Протеин — не обязательная добавка, а удобный способ добрать белок, когда еды не хватает или нет времени
              готовить.
            </p>
            <Link to="/catalog?cat=protein" className={styles.tipLink}>
              Протеин в каталоге
              <ArrowIcon size={16} />
            </Link>
          </div>
        </div>
        <p className={styles.disclaimer}>
          Это ориентир по формуле, а не медицинская рекомендация. При болезнях, беременности и в подростковом возрасте
          сначала посоветуйся с врачом.
        </p>
      </section>
    </>
  )
}
