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

export function formatPrice(value: number): string {
  return `${formatNumber(value)} ₼`
}
