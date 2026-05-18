# FinTrack — веб-приложение для учёта личных финансов

Дипломный проект. React 18 + Vite + Tailwind CSS + Recharts.

## Стек технологий

- **Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Recharts, Lucide React
- **Хранение данных:** localStorage (клиентская версия)
- **Деплой:** GitHub Pages

## Функциональность

- Авторизация (демо-режим)
- Дашборд с метриками баланса, доходов и расходов
- CRUD транзакций с категориями, мультивалютной поддержкой и поиском
- Цели накопления с прогресс-баром и расчётом темпа накопления
- Аналитика: линейный график динамики, круговая диаграмма расходов, столбчатый балансовый график
- Настройки профиля и валюты

## Локальный запуск

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev
```

Приложение откроется на `http://localhost:5173`

## Структура проекта

```
fintrack/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── package.json
└── src/
    ├── main.jsx          # Точка входа
    ├── App.jsx           # Роутинг, глобальный state
    ├── index.css         # Tailwind + компонентные классы
    ├── components/
    │   ├── Sidebar.jsx          # Боковая навигация
    │   └── TransactionForm.jsx  # Форма транзакции (создание/редактирование)
    ├── pages/
    │   ├── Login.jsx        # Страница входа/регистрации
    │   ├── Dashboard.jsx    # Главная: метрики, последние транзакции, цели
    │   ├── Transactions.jsx # Список транзакций с фильтрами и поиском
    │   ├── Goals.jsx        # Цели накопления
    │   ├── Analytics.jsx    # Графики и аналитика
    │   └── Settings.jsx     # Настройки профиля
    ├── hooks/
    │   └── useLocalStorage.js  # Хук для работы с localStorage
    └── utils/
        ├── formatters.js   # Форматирование сумм, дат, генерация ID
        └── initialData.js  # Начальные данные, категории, валюты
```

## Демо-вход

Email: `demo@fintrack.app`  
Пароль: `demo1234`
