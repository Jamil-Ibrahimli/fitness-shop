/**
 * Числа по-азербайджански: дробная часть через запятую (1,5), тысячи — неразрывным пробелом (2 760).
 * Не через Intl: браузеры по-разному знают формат 'az-AZ' (Chrome ставит точку вместо запятой).
 */
export function formatNumber(value: number): string {
  const sign = value < 0 ? '-' : ''
  const [int, dec] = String(Math.abs(value)).split('.')
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return sign + grouped + (dec ? `,${dec}` : '')
}

/** Цена: целая — без копеек (65 ₼), дробная — всегда две цифры (60,20 ₼, а не 60,2 ₼). */
export function formatPrice(value: number): string {
  const [int, dec] = formatNumber(Math.round(value * 100) / 100).split(',')
  return `${int}${dec ? ',' + dec.padEnd(2, '0') : ''} ₼`
}
