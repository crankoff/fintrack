import { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Goals from './pages/Goals'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import Login from './pages/Login'
import TransactionForm from './components/TransactionForm'
import { useLocalStorage } from './hooks/useLocalStorage'
import {
  INITIAL_TRANSACTIONS, INITIAL_GOALS, INITIAL_SETTINGS
} from './utils/initialData'

export default function App() {
  const [isAuth, setIsAuth] = useLocalStorage('ft_auth', false)
  const [transactions, setTransactions] = useLocalStorage('ft_transactions', INITIAL_TRANSACTIONS)
  const [goals, setGoals]               = useLocalStorage('ft_goals',        INITIAL_GOALS)
  const [settings, setSettings]         = useLocalStorage('ft_settings',     INITIAL_SETTINGS)
  const [showAddTx, setShowAddTx]       = useState(false)

  /* ---- Auth ---- */
  function handleLogin(name) {
    if (name) setSettings(s => ({ ...s, name }))
    setIsAuth(true)
  }
  function handleLogout() { setIsAuth(false) }

  /* ---- Transactions CRUD ---- */
  function saveTx(tx) {
    setTransactions(prev => {
      const idx = prev.findIndex(t => t.id === tx.id)
      return idx >= 0 ? prev.map(t => t.id === tx.id ? tx : t) : [tx, ...prev]
    })
  }
  function deleteTx(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }

  /* ---- Goals CRUD ---- */
  function saveGoal(g) {
    setGoals(prev => {
      const idx = prev.findIndex(x => x.id === g.id)
      return idx >= 0 ? prev.map(x => x.id === g.id ? g : x) : [...prev, g]
    })
  }
  function deleteGoal(id) { setGoals(prev => prev.filter(g => g.id !== id)) }

  /* ---- Reset ---- */
  function handleReset() {
    setTransactions(INITIAL_TRANSACTIONS)
    setGoals(INITIAL_GOALS)
    setSettings(INITIAL_SETTINGS)
  }

  /* ---- Layout ---- */
  if (!isAuth) {
    return <Login onLogin={handleLogin} />
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar userName={settings?.name} onLogout={handleLogout} />

      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/"             element={
            <Dashboard
              transactions={transactions}
              goals={goals}
              settings={settings}
              onAddTransaction={() => setShowAddTx(true)}
            />}
          />
          <Route path="/transactions" element={
            <Transactions
              transactions={transactions}
              onSave={saveTx}
              onDelete={deleteTx}
              settings={settings}
            />}
          />
          <Route path="/goals"        element={
            <Goals
              goals={goals}
              onSave={saveGoal}
              onDelete={deleteGoal}
              settings={settings}
            />}
          />
          <Route path="/analytics"    element={
            <Analytics transactions={transactions} settings={settings} />}
          />
          <Route path="/settings"     element={
            <Settings settings={settings} onSave={setSettings} onReset={handleReset} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Быстрое добавление транзакции с любой страницы */}
      {showAddTx && (
        <div className="fixed inset-0 bg-black/30 flex items-start justify-center pt-16 z-50 p-4"
          onClick={e => { if (e.target === e.currentTarget) setShowAddTx(false) }}>
          <div className="w-full max-w-md">
            <TransactionForm onSave={saveTx} onClose={() => setShowAddTx(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
