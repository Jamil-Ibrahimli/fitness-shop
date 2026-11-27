const nf = new Intl.NumberFormat('ru-RU')

export function formatPrice(value: number): string {
  return `${nf.format(value)} ₼`
}

export function formatNumber(value: number): string {
  return nf.format(value)
}
