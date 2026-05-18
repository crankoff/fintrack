import { useState } from 'react'
import { X } from 'lucide-react'
import { CATEGORIES, CURRENCIES } from '../utils/initialData'
import { genId } from '../utils/formatters'

const today = new Date().toISOString().slice(0, 10)

export default function TransactionForm({ onSave, onClose, initial }) {
  const [form, setForm] = useState(initial || {
    type: 'expense', categoryId: 'food', amount: '',
    date: today, note: '', currency: 'RUB',
  })
  const [error, setError] = useState('')

  const cats = CATEGORIES.filter(c => c.type === form.type)

  function set(field, val) {
    setForm(f => ({ ...f, [field]: val }))
    if (field === 'type') {
      setForm(f => ({ ...f, type: val, categoryId: CATEGORIES.find(c => c.type === val)?.id || '' }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Введите корректную сумму')
      return
    }
    if (!form.categoryId) { setError('Выберите категорию'); return }
    onSave({ ...form, id: initial?.id || genId(), amount: Number(form.amount) })
    onClose()
  }

  return (
    <div className="card border-teal-200 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-gray-900 text-sm">
          {initial ? 'Редактировать транзакцию' : 'Новая транзакция'}
        </h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={16} /></button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Тип */}
        <div className="flex gap-2 mb-3">
          {['expense', 'income'].map(t => (
            <button
              key={t} type="button"
              onClick={() => set('type', t)}
              className={`flex-1 py-1.5 rounded-lg text-sm font-medium border transition-colors
                ${form.type === t
                  ? t === 'income'
                    ? 'bg-teal-50 border-teal-200 text-teal-700'
                    : 'bg-red-50 border-red-200 text-red-700'
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
            >
              {t === 'expense' ? 'Расход' : 'Доход'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 mb-2">
          {/* Сумма */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Сумма</label>
            <input
              type="number" min="0.01" step="0.01" placeholder="0.00"
              value={form.amount}
              onChange={e => set('amount', e.target.value)}
              className="input"
              required
            />
          </div>
          {/* Валюта */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Валюта</label>
            <select value={form.currency} onChange={e => set('currency', e.target.value)} className="input">
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
              ))}
            </select>
          </div>
          {/* Категория */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Категория</label>
            <select value={form.categoryId} onChange={e => set('categoryId', e.target.value)} className="input">
              {cats.map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>
          {/* Дата */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Дата</label>
            <input type="date" value={form.date} max={today}
              onChange={e => set('date', e.target.value)} className="input" />
          </div>
        </div>

        {/* Комментарий */}
        <div className="mb-3">
          <label className="text-xs text-gray-500 mb-1 block">Комментарий (необязательно)</label>
          <input type="text" placeholder="Напр.: Перекрёсток, аванс..."
            value={form.note} onChange={e => set('note', e.target.value)} className="input" />
        </div>

        {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

        <div className="flex gap-2">
          <button type="submit" className="btn-primary">Сохранить</button>
          <button type="button" onClick={onClose} className="btn-ghost">Отмена</button>
        </div>
      </form>
    </div>
  )
}
