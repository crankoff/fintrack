export function formatAmount(amount, currency = 'RUB') {
  const symbols = { RUB: '₽', USD: '$', EUR: '€', PLN: 'zł' }
  const sym = symbols[currency] || currency
  return new Intl.NumberFormat('ru-RU').format(amount) + ' ' + sym
}

export function formatDate(dateStr) {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(date)
}

export function formatMonth(dateStr) {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('ru-RU', { month: 'short' }).format(date)
}

export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function getMonthKey(dateStr) {
  return dateStr.slice(0, 7)
}
