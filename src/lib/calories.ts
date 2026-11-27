export type Sex = 'male' | 'female'
export type Goal = 'lose' | 'maintain' | 'gain'
export type ActivityId = 'min' | 'light' | 'moderate' | 'high' | 'extreme'

export const activityLevels: { id: ActivityId; label: string; hint: string; factor: number }[] = [
  { id: 'min', label: 'Почти не двигаюсь', hint: 'Офис, тренировок нет', factor: 1.2 },
  { id: 'light', label: 'Немного', hint: '1–3 тренировки в неделю', factor: 1.375 },
  { id: 'moderate', label: 'Средне', hint: '3–5 тренировок в неделю', factor: 1.55 },
  { id: 'high', label: 'Много', hint: '6–7 тренировок в неделю', factor: 1.725 },
  { id: 'extreme', label: 'Очень много', hint: 'Физическая работа + спорт', factor: 1.9 },
]

export const goals: { id: Goal; label: string; factor: number; note: string }[] = [
  { id: 'lose', label: 'Похудеть', factor: 0.85, note: 'Дефицит 15% — худеешь без голода и срывов.' },
  { id: 'maintain', label: 'Поддерживать', factor: 1, note: 'Держишь вес и спокойно прогрессируешь в зале.' },
  { id: 'gain', label: 'Набрать', factor: 1.1, note: 'Профицит 10% — растут мышцы, а не живот.' },
]

export interface CalcInput {
  sex: Sex
  age: number
  height: number
  weight: number
  activity: ActivityId
  goal: Goal
}

export interface CalcResult {
  bmr: number
  maintenance: number
  target: number
  proteinMin: number
  proteinMax: number
}

/** Базовый обмен по формуле Миффлина–Сан Жеора. */
export function mifflinStJeor(sex: Sex, weight: number, height: number, age: number): number {
  const base = 10 * weight + 6.25 * height - 5 * age
  return sex === 'male' ? base + 5 : base - 161
}

const round10 = (n: number) => Math.round(n / 10) * 10

export function calculate(input: CalcInput): CalcResult {
  const bmr = mifflinStJeor(input.sex, input.weight, input.height, input.age)
  const activity = activityLevels.find((a) => a.id === input.activity)?.factor ?? 1.2
  const goal = goals.find((g) => g.id === input.goal)?.factor ?? 1
  const maintenance = bmr * activity

  return {
    bmr: Math.round(bmr),
    maintenance: round10(maintenance),
    target: round10(maintenance * goal),
    proteinMin: Math.round(input.weight * 1.6),
    proteinMax: Math.round(input.weight * 2.2),
  }
}
