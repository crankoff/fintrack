import { useState, useMemo } from 'react'
import { Plus, Search, Pencil, Trash2 } from 'lucide-react'
import { CATEGORIES } from '../utils/initialData'
import { formatAmount, formatDate } from '../utils/formatters'
import TransactionForm from '../components/TransactionForm'

export default function Transactions({ transactions, onSave, onDelete, settings }) {
  const currency = settings?.currency || 'RUB'
  const [showForm, setShowForm]   = useState(false)
  const [editing, setEditing]     = useState(null)
  const [filter, setFilter]       = useState('all')
  const [search, setSearch]       = useState('')

  const filtered = useMemo(() => {
    return [...transactions]
      .filter(t => filter === 'all' || t.type === filter)
      .filter(t => {
        if (!search.trim()) return true
        const cat = CATEGORIES.find(c => c.id === t.categoryId)
        const q = search.toLowerCase()
        return (
          (cat?.name || '').toLowerCase().includes(q) ||
          (t.note || '').toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [transactions, filter, search])

  const totals = useMemo(() => ({
    income:  filtered.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0),
    expense: filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
  }), [filtered])

  function handleEdit(tx) { setEditing(tx); setShowForm(true) }
  function handleClose() { setShowForm(false); setEditing(null) }
  function handleSave(tx) { onSave(tx); handleClose() }

  function getCat(id) { return CATEGORIES.find(c => c.id === id) }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Заголовок */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-semibold text-gray-900">Транзакции</h1>
        <button onClick={() => { setEditing(null); setShowForm(true) }} className="btn-primary">
          <Plus size={15} /> Добавить
        </button>
      </div>

      {/* Форма добавления/редактирования */}
      {showForm && (
        <TransactionForm
          initial={editing}
          onSave={handleSave}
          onClose={handleClose}
        />
      )}

      {/* Итоги отфильтрованного */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="metric-card">
          <span className="metric-label">Доходы (выборка)</span>
          <span className="text-lg font-semibold text-teal-600">{formatAmount(totals.income, currency)}</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Расходы (выборка)</span>
          <span className="text-lg font-semibold text-red-500">{formatAmount(totals.expense, currency)}</span>
        </div>
      </div>

      {/* Фильтры и поиск */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {[['all','Все'],['income','Доходы'],['expense','Расходы']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)}
            className={`px-3 py-1 rounded-lg text-sm border transition-colors
              ${filter === val
                ? val === 'income' ? 'bg-teal-50 border-teal-200 text-teal-700 font-medium'
                  : val === 'expense' ? 'bg-red-50 border-red-200 text-red-600 font-medium'
                  : 'bg-gray-100 border-gray-200 text-gray-900 font-medium'
                : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
            {label}
          </button>
        ))}
        <div className="flex-1 min-w-[160px] relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Поиск по категории..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="input pl-7" />
        </div>
      </div>

      {/* Список */}
      <div className="card p-0 overflow-hidden">
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-10">Ничего не найдено</p>
        ) : (
          <ul>
            {filtered.map((tx, i) => {
              const cat = getCat(tx.categoryId)
              return (
                <li key={tx.id}
                  className={`flex items-center gap-3 px-4 py-3
                    ${i < filtered.length - 1 ? 'border-b border-gray-100' : ''}
                    hover:bg-gray-50 transition-colors group`}
                >
                  <span className="text-xl w-8 text-center">{cat?.icon || '💸'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800">{cat?.name}</p>
                    <p className="text-xs text-gray-400">{tx.note || '—'} · {formatDate(tx.date)}</p>
                  </div>
                  <span className={`text-sm font-semibold mr-2
                    ${tx.type === 'income' ? 'text-teal-600' : 'text-red-500'}`}>
                    {tx.type === 'income' ? '+' : '−'}{formatAmount(tx.amount, tx.currency)}
                  </span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(tx)}
                      className="p-1 rounded text-gray-400 hover:text-teal-600 hover:bg-teal-50">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => { if (confirm('Удалить транзакцию?')) onDelete(tx.id) }}
                      className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}
