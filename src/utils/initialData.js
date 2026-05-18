export const CATEGORIES = [
  { id: 'salary',    name: 'Зарплата',    icon: '💼', type: 'income'  },
  { id: 'freelance', name: 'Фриланс',     icon: '💻', type: 'income'  },
  { id: 'other_in',  name: 'Прочий доход',icon: '💰', type: 'income'  },
  { id: 'housing',   name: 'Жильё',       icon: '🏠', type: 'expense' },
  { id: 'food',      name: 'Продукты',    icon: '🛒', type: 'expense' },
  { id: 'transport', name: 'Транспорт',   icon: '🚗', type: 'expense' },
  { id: 'cafe',      name: 'Кафе',        icon: '☕', type: 'expense' },
  { id: 'health',    name: 'Здоровье',    icon: '💊', type: 'expense' },
  { id: 'subs',      name: 'Подписки',    icon: '📺', type: 'expense' },
  { id: 'clothes',   name: 'Одежда',      icon: '👕', type: 'expense' },
  { id: 'sport',     name: 'Спорт',       icon: '🏋️', type: 'expense' },
  { id: 'other_ex',  name: 'Прочее',      icon: '📦', type: 'expense' },
]

export const CURRENCIES = [
  { code: 'RUB', symbol: '₽', name: 'Российский рубль' },
  { code: 'USD', symbol: '$', name: 'Доллар США'       },
  { code: 'EUR', symbol: '€', name: 'Евро'             },
  { code: 'PLN', symbol: 'zł', name: 'Польский злотый' },
]

export const INITIAL_TRANSACTIONS = [
  { id: '1', type: 'income',  categoryId: 'salary',    amount: 85000, date: '2025-05-10', note: 'Оклад за май',         currency: 'RUB' },
  { id: '2', type: 'expense', categoryId: 'housing',   amount: 22000, date: '2025-05-09', note: 'Аренда квартиры',      currency: 'RUB' },
  { id: '3', type: 'expense', categoryId: 'food',      amount: 3200,  date: '2025-05-08', note: 'Перекрёсток',          currency: 'RUB' },
  { id: '4', type: 'expense', categoryId: 'transport', amount: 1500,  date: '2025-05-07', note: 'Метро + Яндекс.Такси', currency: 'RUB' },
  { id: '5', type: 'income',  categoryId: 'freelance', amount: 12000, date: '2025-05-03', note: 'Upwork — проект',       currency: 'RUB' },
  { id: '6', type: 'expense', categoryId: 'cafe',      amount: 890,   date: '2025-05-05', note: 'Кафе Hype',            currency: 'RUB' },
  { id: '7', type: 'expense', categoryId: 'subs',      amount: 699,   date: '2025-05-06', note: 'Netflix',               currency: 'RUB' },
  { id: '8', type: 'expense', categoryId: 'health',    amount: 450,   date: '2025-05-02', note: 'Аптека',               currency: 'RUB' },
  { id: '9', type: 'expense', categoryId: 'food',      amount: 2100,  date: '2025-04-28', note: 'ВкусВилл',             currency: 'RUB' },
  { id: '10', type: 'income', categoryId: 'salary',    amount: 85000, date: '2025-04-10', note: 'Оклад за апрель',      currency: 'RUB' },
  { id: '11', type: 'expense', categoryId: 'housing',  amount: 22000, date: '2025-04-09', note: 'Аренда квартиры',      currency: 'RUB' },
  { id: '12', type: 'expense', categoryId: 'clothes',  amount: 4500,  date: '2025-04-15', note: 'Кроссовки',            currency: 'RUB' },
  { id: '13', type: 'expense', categoryId: 'food',     amount: 2800,  date: '2025-04-12', note: 'Продукты',             currency: 'RUB' },
  { id: '14', type: 'expense', categoryId: 'transport',amount: 1200,  date: '2025-04-20', note: 'Транспорт',            currency: 'RUB' },
  { id: '15', type: 'expense', categoryId: 'cafe',     amount: 1200,  date: '2025-04-22', note: 'Рестораны',            currency: 'RUB' },
]

export const INITIAL_GOALS = [
  { id: 'g1', name: 'Отпуск в Японии',  icon: '✈️', current: 150000, target: 200000, deadline: '2025-07-01', color: '#1D9E75' },
  { id: 'g2', name: 'Новый ноутбук',    icon: '💻', current: 45000,  target: 90000,  deadline: '2025-09-01', color: '#378ADD' },
  { id: 'g3', name: 'Резервный фонд',   icon: '🛡️', current: 85000,  target: 300000, deadline: '2025-12-01', color: '#BA7517' },
]

export const INITIAL_SETTINGS = {
  name:     'Алексей',
  currency: 'RUB',
  theme:    'light',
}
