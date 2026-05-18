import { useState } from 'react'
import { Wallet } from 'lucide-react'

export default function Login({ onLogin }) {
  const [tab, setTab]       = useState('login')
  const [name, setName]     = useState('')
  const [email, setEmail]   = useState('demo@fintrack.app')
  const [password, setPassword] = useState('demo1234')
  const [error, setError]   = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (tab === 'register') {
      if (!name.trim()) { setError('Введите имя'); return }
      if (!email.includes('@')) { setError('Некорректный email'); return }
      if (password.length < 6) { setError('Пароль минимум 6 символов'); return }
    } else {
      if (!email || !password) { setError('Заполните поля'); return }
    }
    onLogin(tab === 'register' ? name : undefined)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Логотип */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-teal-400 flex items-center justify-center mb-3">
            <Wallet className="text-white" size={28} />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">FinTrack</h1>
          <p className="text-sm text-gray-500 mt-1">Учёт личных финансов</p>
        </div>

        <div className="card">
          {/* Вкладки */}
          <div className="flex border border-gray-200 rounded-lg overflow-hidden mb-5">
            {[['login','Вход'],['register','Регистрация']].map(([t, label]) => (
              <button key={t} type="button" onClick={() => { setTab(t); setError('') }}
                className={`flex-1 py-2 text-sm font-medium transition-colors
                  ${tab === t ? 'bg-teal-50 text-teal-700' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {tab === 'register' && (
              <div className="mb-3">
                <label className="text-xs text-gray-500 mb-1 block">Имя</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  placeholder="Ваше имя" className="input" autoFocus />
              </div>
            )}
            <div className="mb-3">
              <label className="text-xs text-gray-500 mb-1 block">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="email@example.com" className="input" />
            </div>
            <div className="mb-1">
              <label className="text-xs text-gray-500 mb-1 block">Пароль</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder={tab === 'register' ? 'Минимум 6 символов' : '••••••••'} className="input" />
            </div>

            {error && <p className="text-xs text-red-500 mt-2 mb-1">{error}</p>}

            <button type="submit" className="btn-primary w-full justify-center mt-4">
              {tab === 'login' ? 'Войти в систему' : 'Создать аккаунт'}
            </button>
          </form>

          {tab === 'login' && (
            <p className="text-xs text-gray-400 text-center mt-3">
              Демо: demo@fintrack.app / demo1234
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
