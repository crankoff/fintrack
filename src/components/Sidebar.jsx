import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, ArrowLeftRight, Target,
  BarChart2, Settings, LogOut, Wallet
} from 'lucide-react'

const links = [
  { to: '/',             icon: LayoutDashboard, label: 'Дашборд'          },
  { to: '/transactions', icon: ArrowLeftRight,  label: 'Транзакции'       },
  { to: '/goals',        icon: Target,          label: 'Цели накопления'  },
  { to: '/analytics',    icon: BarChart2,        label: 'Аналитика'        },
  { to: '/settings',     icon: Settings,        label: 'Настройки'        },
]

export default function Sidebar({ userName, onLogout }) {
  return (
    <aside className="w-52 shrink-0 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      {/* Лого */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-gray-100">
        <Wallet className="text-teal-400" size={22} />
        <span className="font-semibold text-gray-900 text-lg">FinTrack</span>
      </div>

      {/* Навигация */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Профиль + выход */}
      <div className="p-2 border-t border-gray-100">
        <div className="flex items-center gap-2 px-2 py-1.5 mb-1">
          <div className="w-7 h-7 rounded-full bg-teal-50 flex items-center justify-center
                          text-xs font-semibold text-teal-600">
            {(userName || 'U').slice(0, 2).toUpperCase()}
          </div>
          <span className="text-sm text-gray-700 font-medium truncate">{userName || 'Пользователь'}</span>
        </div>
        <button
          onClick={onLogout}
          className="nav-link w-full text-gray-400 hover:text-red-500 hover:bg-red-50"
        >
          <LogOut size={15} />
          <span>Выйти</span>
        </button>
      </div>
    </aside>
  )
}
