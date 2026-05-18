import { useMemo } from 'react'
import {
  LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell, Tooltip, XAxis, YAxis,
  CartesianGrid, Legend, ResponsiveContainer
} from 'recharts'
import { CATEGORIES } from '../utils/initialData'
import { formatAmount } from '../utils/formatters'

const COLORS_PIE = ['#1D9E75','#378ADD','#BA7517','#D4537E','#7F77DD','#E24B4A','#5DCAA5','#EF9F27']

function shortMonth(dateStr) {
  return new Intl.DateTimeFormat('ru-RU', { month: 'short' }).format(new Date(dateStr + '-01'))
}

export default function Analytics({ transactions, settings }) {
  const currency = settings?.currency || 'RUB'

  // Последние 6 месяцев
  const monthlyData = useMemo(() => {
    const months = {}
    for (let i = 5; i >= 0; i--) {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i)
      const key = d.toISOString().slice(0, 7)
      months[key] = { month: shortMonth(key), income: 0, expense: 0 }
    }
    transactions.forEach(t => {
      const key = t.date.slice(0, 7)
      if (months[key]) {
        if (t.type === 'income')  months[key].income  += t.amount
        else                      months[key].expense += t.amount
      }
    })
    return Object.values(months)
  }, [transactions])

  // Расходы по категориям
  const catData = useMemo(() => {
    const map = {}
    transactions.filter(t => t.type === 'expense').forEach(t => {
      map[t.categoryId] = (map[t.categoryId] || 0) + t.amount
    })
    return Object.entries(map)
      .map(([id, value]) => {
        const cat = CATEGORIES.find(c => c.id === id)
        return { name: cat?.name || id, value, icon: cat?.icon || '📦' }
      })
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
  }, [transactions])

  const totalIncome  = monthlyData.reduce((s, d) => s + d.income,  0)
  const totalExpense = monthlyData.reduce((s, d) => s + d.expense, 0)
  const avgSavings   = totalIncome > 0 ? Math.round((totalIncome - totalExpense) / totalIncome * 100) : 0

  const fmt = v => new Intl.NumberFormat('ru-RU', { notation: 'compact', maximumFractionDigits: 1 }).format(v)
  const tooltipFmt = v => formatAmount(v, currency)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-xl font-semibold text-gray-900 mb-5">Аналитика</h1>

      {/* Сводные метрики */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="metric-card">
          <span className="metric-label">Доходы (6 мес.)</span>
          <span className="metric-value text-teal-600">{formatAmount(totalIncome, currency)}</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Расходы (6 мес.)</span>
          <span className="metric-value text-red-500">{formatAmount(totalExpense, currency)}</span>
        </div>
        <div className="metric-card">
          <span className="metric-label">Средняя доля сбережений</span>
          <span className={`metric-value ${avgSavings >= 0 ? 'text-gray-900' : 'text-red-500'}`}>
            {avgSavings}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Линейный: доходы vs расходы */}
        <div className="card">
          <h2 className="text-sm font-medium text-gray-900 mb-4">Динамика за 6 месяцев</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip formatter={tooltipFmt} labelStyle={{ color: '#374151' }}
                contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="income"  name="Доходы"  stroke="#1D9E75" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="expense" name="Расходы" stroke="#E24B4A" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Круговая: расходы по категориям */}
        <div className="card">
          <h2 className="text-sm font-medium text-gray-900 mb-4">Расходы по категориям</h2>
          {catData.length === 0 ? (
            <div className="h-[220px] flex items-center justify-center text-gray-400 text-sm">
              Нет данных о расходах
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={catData} dataKey="value" nameKey="name"
                  cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                  paddingAngle={2}>
                  {catData.map((_, i) => (
                    <Cell key={i} fill={COLORS_PIE[i % COLORS_PIE.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={tooltipFmt}
                  contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
                <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Барчарт баланса */}
      <div className="card">
        <h2 className="text-sm font-medium text-gray-900 mb-4">Ежемесячный баланс (доходы − расходы)</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={monthlyData.map(d => ({ ...d, balance: d.income - d.expense }))}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11, fill: '#9ca3af' }} />
            <Tooltip formatter={tooltipFmt}
              contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
            <Bar dataKey="balance" name="Баланс" radius={[4, 4, 0, 0]}>
              {monthlyData.map((d, i) => (
                <Cell key={i} fill={d.income - d.expense >= 0 ? '#1D9E75' : '#E24B4A'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
