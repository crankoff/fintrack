import { useState } from 'react'
import { Save, RotateCcw } from 'lucide-react'
import { CURRENCIES } from '../utils/initialData'

export default function Settings({ settings, onSave, onReset }) {
  const [form, setForm] = useState({ ...settings })
  const [saved, setSaved] = useState(false)

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function handleSave(e) {
    e.preventDefault()
    onSave(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-semibold text-gray-900 mb-5">Настройки</h1>

      <form onSubmit={handleSave} noValidate>
        <div className="card mb-4">
          <h2 className="text-sm font-medium text-gray-900 mb-3">Профиль</h2>
          <div className="mb-3">
            <label className="text-xs text-gray-500 mb-1 block">Как вас называть?</label>
            <input type="text" value={form.name}
              onChange={e => set('name', e.target.value)}
              placeholder="Ваше имя" className="input" />
          </div>
        </div>

        <div className="card mb-4">
          <h2 className="text-sm font-medium text-gray-900 mb-3">Финансы</h2>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Основная валюта</label>
            <select value={form.currency} onChange={e => set('currency', e.target.value)} className="input">
              {CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>
                  {c.symbol} {c.code} — {c.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-1.5">
              Используется для отображения суммарных показателей. Мультивалютные транзакции сохраняются в исходной валюте.
            </p>
          </div>
        </div>

        <div className="card mb-5 border-red-100">
          <h2 className="text-sm font-medium text-gray-900 mb-2">Данные</h2>
          <p className="text-xs text-gray-400 mb-3">
            Все данные хранятся локально в браузере (localStorage). Удаление сбросит приложение к начальному состоянию.
          </p>
          <button type="button" onClick={() => { if (confirm('Сбросить все данные? Это действие необратимо.')) onReset() }}
            className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 border border-red-200
                       hover:border-red-300 px-3 py-1.5 rounded-lg transition-colors">
            <RotateCcw size={13} /> Сбросить все данные
          </button>
        </div>

        <button type="submit" className="btn-primary w-full justify-center">
          <Save size={15} />
          {saved ? 'Сохранено ✓' : 'Сохранить настройки'}
        </button>
      </form>
    </div>
  )
}
