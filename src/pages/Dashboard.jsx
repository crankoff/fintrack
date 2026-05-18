import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, TrendingDown, Wallet, PiggyBank, Plus, ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../utils/initialData'
import { formatAmount, formatDate } from '../utils/formatters'

export default function Dashboard({ transactions, goals, settings, onAddTransaction }) {
  const currency = settings?.currency || 'RUB'

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7)
    const monthly = transactions.filter(t => t.date.startsWith(currentMonth))
    const totalIncome  = monthly.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const totalExpense = monthly.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const balance = transactions.reduce((s, t) =>
      t.type === 'income' ? s + t.amount : s - t.amount, 0)
    return { totalIncome, totalExpense, balance }
  }, [transactions])

  const recent = useMemo(() =>
    [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6),
    [transactions]
  )

  const goalsSummary = useMemo(() =>
    goals.slice(0, 3).map(g => ({ ...g, pct: Math.min(100, Math.round(g.current / g.target * 100)) })),
    [goals]
  )

  function getCat(id) { return CATEGORIES.find(c => c.id === id) }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Заголовок */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Добрый день, {settings?.name || 'Пользователь'} 👋
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Intl.DateTimeFormat('ru-RU', { dateStyle: 'full' }).format(new Date())}
          </p>
        </div>
        <button onClick={onAddTransaction} className="btn-primary">
          <Plus size={15} /> Транзакция
        </button>
      </div>

      {/* Метрики */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="metric-card">
          <span className="metric-label flex items-center gap-1">
            <Wallet size={12} /> Общий баланс
          </span>
          <span className={`metric-value ${balance >= 0 ? 'text-gray-900' : 'text-red-500'}`}>
            {formatAmount(balance, currency)}
          </span>
        </div>
        <div className="metric-card">
          <span className="metric-label flex items-center gap-1">
            <TrendingUp size={12} className="text-teal-400" /> Доходы / мес.
          </span>
          <span className="metric-value text-teal-600">{formatAmount(totalIncome, currency)}</span>
        </div>
        <div className="metric-card">
          <span className="metric-label flex items-center gap-1">
            <TrendingDown size={12} className="text-red-400" /> Расходы / мес.
          </span>
          <span className="metric-value text-red-500">{formatAmount(totalExpense, currency)}</span>
        </div>
        <div className="metric-card">
          <span className="metric-label flex items-center gap-1">
            <PiggyBank size={12} /> Сохранено / мес.
          </span>
          <span className={`metric-value ${totalIncome - totalExpense >= 0 ? 'text-gray-900' : 'text-red-500'}`}>
            {formatAmount(totalIncome - totalExpense, currency)}
          </span>
          {totalIncome > 0 && (
            <span className="text-xs text-gray-400">
              {Math.round((totalIncome - totalExpense) / totalIncome * 100)}% от доходов
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Последние транзакции */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900 text-sm">Последние операции</h2>
            <Link to="/transactions" className="text-xs text-teal-600 hover:text-teal-800 flex items-center gap-0.5">
              Все <ArrowRight size={12} />
            </Link>
          </div>
          <ul className="space-y-0">
            {recent.map((tx, i) => {
              const cat = getCat(tx.categoryId)
              return (
                <li key={tx.id}
                  className={`flex items-center gap-3 py-2.5 ${i < recent.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  <span className="text-lg w-8 text-center">{cat?.icon || '💸'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{cat?.name || 'Прочее'}</p>
                    <p className="text-xs text-gray-400">{tx.note || formatDate(tx.date)}</p>
                  </div>
                  <span className={`text-sm font-semibold ${tx.type === 'income' ? 'text-teal-600' : 'text-red-500'}`}>
                    {tx.type === 'income' ? '+' : '−'}{formatAmount(tx.amount, tx.currency)}
                  </span>
                </li>
              )
            })}
            {!recent.length && (
              <li className="py-6 text-center text-sm text-gray-400">
                Транзакций пока нет.{' '}
                <button onClick={onAddTransaction} className="text-teal-600 hover:underline">Добавить первую?</button>
              </li>
            )}
          </ul>
        </div>

        {/* Цели накопления */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium text-gray-900 text-sm">Цели накопления</h2>
            <Link to="/goals" className="text-xs text-teal-600 hover:text-teal-800 flex items-center gap-0.5">
              Все <ArrowRight size={12} />
            </Link>
          </div>
          <ul className="space-y-4">
            {goalsSummary.map(g => (
              <li key={g.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-800">{g.icon} {g.name}</span>
                  <span className="text-xs text-gray-500">{g.pct}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="progress-fill h-full rounded-full"
                    style={{ width: `${g.pct}%`, background: g.color }} />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-400">{formatAmount(g.current, currency)}</span>
                  <span className="text-xs text-gray-400">{formatAmount(g.target, currency)}</span>
                </div>
              </li>
            ))}
            {!goalsSummary.length && (
              <li className="py-6 text-center text-sm text-gray-400">
                Целей пока нет.{' '}
                <Link to="/goals" className="text-teal-600 hover:underline">Создать?</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
