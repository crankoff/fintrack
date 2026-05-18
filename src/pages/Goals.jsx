import { useState } from 'react'
import { Plus, Pencil, Trash2, X } from 'lucide-react'
import { genId } from '../utils/formatters'
import { formatAmount } from '../utils/formatters'

const COLORS = ['#1D9E75','#378ADD','#BA7517','#D4537E','#7F77DD','#E24B4A']
const ICONS  = ['✈️','💻','🛡️','🏠','🚗','💎','🎓','📱','🌴','💍']

const emptyGoal = { name: '', icon: '🎯', target: '', current: '', deadline: '', color: '#1D9E75' }

export default function Goals({ goals, onSave, onDelete, settings }) {
  const currency = settings?.currency || 'RUB'
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing]   = useState(null)
  const [form, setForm]         = useState(emptyGoal)
  const [error, setError]       = useState('')

  function openCreate() { setEditing(null); setForm(emptyGoal); setShowForm(true) }
  function openEdit(g) { setEditing(g); setForm({ ...g }); setShowForm(true) }
  function closeForm() { setShowForm(false); setEditing(null); setError('') }

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function handleSave(e) {
    e.preventDefault()
    if (!form.name.trim()) { setError('Введите название цели'); return }
    if (!form.target || Number(form.target) <= 0) { setError('Введите сумму цели'); return }
    onSave({
      ...form,
      id: editing?.id || genId(),
      target:  Number(form.target),
      current: Number(form.current) || 0,
    })
    closeForm()
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-semibold text-gray-900">Цели накопления</h1>
        <button onClick={openCreate} className="btn-primary"><Plus size={15} /> Новая цель</button>
      </div>

      {/* Форма */}
      {showForm && (
        <div className="card border-teal-200 mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-sm text-gray-900">{editing ? 'Редактировать цель' : 'Новая цель'}</h3>
            <button onClick={closeForm}><X size={15} className="text-gray-400" /></button>
          </div>
          <form onSubmit={handleSave} noValidate>
            <div className="mb-2">
              <label className="text-xs text-gray-500 mb-1 block">Название</label>
              <input value={form.name} onChange={e => set('name', e.target.value)}
                placeholder="Отпуск, ноутбук, резервный фонд..." className="input" />
            </div>
            {/* Иконки */}
            <div className="mb-2">
              <label className="text-xs text-gray-500 mb-1 block">Иконка</label>
              <div className="flex flex-wrap gap-1.5">
                {ICONS.map(ic => (
                  <button key={ic} type="button" onClick={() => set('icon', ic)}
                    className={`w-8 h-8 rounded-lg text-base flex items-center justify-center border
                      ${form.icon === ic ? 'border-teal-400 bg-teal-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                    {ic}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Целевая сумма</label>
                <input type="number" min="1" value={form.target}
                  onChange={e => set('target', e.target.value)} placeholder="100 000" className="input" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Уже накоплено</label>
                <input type="number" min="0" value={form.current}
                  onChange={e => set('current', e.target.value)} placeholder="0" className="input" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Срок (необяз.)</label>
                <input type="date" value={form.deadline}
                  onChange={e => set('deadline', e.target.value)} className="input" />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Цвет</label>
                <div className="flex gap-1.5 pt-1">
                  {COLORS.map(c => (
                    <button key={c} type="button" onClick={() => set('color', c)}
                      style={{ background: c }}
                      className={`w-6 h-6 rounded-full border-2 transition-transform
                        ${form.color === c ? 'border-gray-800 scale-110' : 'border-transparent'}`} />
                  ))}
                </div>
              </div>
            </div>
            {error && <p className="text-xs text-red-500 mb-2">{error}</p>}
            <div className="flex gap-2 mt-1">
              <button type="submit" className="btn-primary">Сохранить</button>
              <button type="button" onClick={closeForm} className="btn-ghost">Отмена</button>
            </div>
          </form>
        </div>
      )}

      {/* Карточки целей */}
      {goals.length === 0 && !showForm && (
        <div className="card text-center py-12 text-gray-400">
          <p className="text-2xl mb-2">🎯</p>
          <p className="text-sm">У вас пока нет целей.</p>
          <button onClick={openCreate} className="mt-3 text-teal-600 text-sm hover:underline">
            Создать первую цель
          </button>
        </div>
      )}

      <div className="space-y-3">
        {goals.map(g => {
          const pct = Math.min(100, Math.round(g.current / g.target * 100))
          const remaining = g.target - g.current
          const dl = g.deadline ? new Date(g.deadline) : null
          const monthsLeft = dl ? Math.max(0, Math.ceil((dl - Date.now()) / (1000 * 60 * 60 * 24 * 30))) : null

          return (
            <div key={g.id} className="card group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: g.color + '20' }}>
                    {g.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{g.name}</p>
                    {dl && (
                      <p className="text-xs text-gray-400">
                        Срок: {new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(dl)}
                        {monthsLeft !== null && ` · осталось ~${monthsLeft} мес.`}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(g)}
                    className="p-1.5 rounded text-gray-400 hover:text-teal-600 hover:bg-teal-50">
                    <Pencil size={13} />
                  </button>
                  <button onClick={() => { if (confirm('Удалить цель?')) onDelete(g.id) }}
                    className="p-1.5 rounded text-gray-400 hover:text-red-500 hover:bg-red-50">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {/* Прогресс */}
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div className="progress-fill h-full rounded-full"
                  style={{ width: `${pct}%`, background: g.color }} />
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Накоплено: <strong className="text-gray-800">{formatAmount(g.current, currency)}</strong></span>
                <span className="font-semibold" style={{ color: g.color }}>{pct}%</span>
                <span>Цель: <strong className="text-gray-800">{formatAmount(g.target, currency)}</strong></span>
              </div>

              {remaining > 0 && (
                <p className="text-xs text-gray-400 mt-1.5">
                  Ещё нужно: {formatAmount(remaining, currency)}
                  {monthsLeft ? ` · ~${formatAmount(Math.ceil(remaining / monthsLeft), currency)}/мес.` : ''}
                </p>
              )}
              {pct >= 100 && (
                <p className="text-xs font-medium mt-1.5" style={{ color: g.color }}>🎉 Цель достигнута!</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
