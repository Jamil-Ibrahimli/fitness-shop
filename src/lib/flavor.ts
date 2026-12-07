/**
 * Цвет кружка-подсказки для вкуса или цвета товара — по ключевым словам в названии.
 * Новый вкус без совпадения получит нейтральный серый кружок — ничего не сломается.
 */
const rules: [RegExp, string][] = [
  [/südlü şokolad/i, '#8a5a3b'],
  [/şokolad|brauni|kakao|qəhvə/i, '#5b3a24'],
  [/karamel/i, '#c47a35'],
  [/darçın/i, '#a8642f'],
  [/peçenye|krem|cookie/i, '#cfa77c'],
  [/vanil/i, '#f1e2bb'],
  [/qaragilə/i, '#4b5aa6'],
  [/göy moruq/i, '#2f7fd6'],
  [/üzüm/i, '#7b3f8c'],
  [/çiyələk|moruq/i, '#e4577a'],
  [/banan/i, '#f0d148'],
  [/qarpız/i, '#e5484d'],
  [/manqo|portağal/i, '#f5a524'],
  [/limon|laym/i, '#b5d33a'],
  [/meyvə/i, '#e8734a'],
  [/dadsız|neytral/i, '#e4e2dc'],
  // цвета аксессуаров
  [/qara/i, '#141414'],
  [/qırmızı/i, '#e63312'],
  [/ağ\b|şəffaf/i, '#f4f4f2'],
]

/**
 * Винительный падеж по гармонии гласных: dad → dadı, rəng → rəngi, ölçü → ölçünü.
 * Нужен для «Dadı seçin» / «Rəngi seçin».
 */
export function accusative(word: string): string {
  const vowels = 'aıoueəiöü'
  const last = [...word.toLocaleLowerCase('az')].reverse().find((c) => vowels.includes(c)) ?? 'a'
  const suffix = 'aı'.includes(last) ? 'ı' : 'ou'.includes(last) ? 'u' : 'eəi'.includes(last) ? 'i' : 'ü'
  const endsWithVowel = vowels.includes(word.slice(-1).toLocaleLowerCase('az'))
  return word + (endsWithVowel ? 'n' : '') + suffix
}

export function flavorColor(name: string): string {
  return rules.find(([re]) => re.test(name))?.[1] ?? '#9d9d98'
}
