export type Sex = 'male' | 'female'
export type Goal = 'lose' | 'maintain' | 'gain'
export type ActivityId = 'min' | 'light' | 'moderate' | 'high' | 'extreme'

export const activityLevels: { id: ActivityId; label: string; hint: string; factor: number }[] = [
  { id: 'min', label: 'Demək olar ki, hərəkət etmirəm', hint: 'Ofis işi, məşq yoxdur', factor: 1.2 },
  { id: 'light', label: 'Az', hint: 'Həftədə 1–3 məşq', factor: 1.375 },
  { id: 'moderate', label: 'Orta', hint: 'Həftədə 3–5 məşq', factor: 1.55 },
  { id: 'high', label: 'Çox', hint: 'Həftədə 6–7 məşq', factor: 1.725 },
  { id: 'extreme', label: 'Çox yüksək', hint: 'Fiziki iş + idman', factor: 1.9 },
]

export const goals: { id: Goal; label: string; factor: number; note: string }[] = [
  { id: 'lose', label: 'Arıqlamaq', factor: 0.85, note: '15% defisit — aclıq və pozulma olmadan arıqlayırsınız.' },
  { id: 'maintain', label: 'Saxlamaq', factor: 1, note: 'Çəkinizi saxlayır, zalda sakit irəliləyirsiniz.' },
  { id: 'gain', label: 'Çəki yığmaq', factor: 1.1, note: '10% profisit — qarın deyil, əzələ böyüyür.' },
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
