# Task Manager SPA

Практическая работа 18: «Реализовать небольшую SPA»

Приложение для управления задачами (To-Do List) с поддержкой аутентификации, маршрутизации и CRUD операций.

## Стек технологий

*   **Frontend:** React, TypeScript, Vite
*   **State Management:** Redux Toolkit
*   **Router:** React Router v6
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Forms:** React Hook Form
*   **Backend (Mock):** JSON Server + JSON Server Auth

## Функционал

*   **Аутентификация:** Вход в систему (Mock-логин), защита маршрутов.
*   **Задачи:**
    *   Просмотр списка задач.
    *   Фильтрация (Все / В процессе / Выполненные).
    *   Поиск по названию.
    *   Создание новой задачи.
    *   Редактирование задачи.
    *   Удаление задачи с подтверждением.
*   **UI/UX:** Адаптивный дизайн, индикаторы загрузки, валидация форм.

## Установка и запуск

1.  Установите зависимости:
    ```bash
    npm install
    ```

2.  Запустите проект (frontend + mock backend):
    ```bash
    npm run dev
    ```

3.  Откройте приложение в браузере: `http://localhost:5173`

## Тестовые данные для входа

*   **Email:** test@example.com
*   **Пароль:** password123

## Структура проекта

*   `src/api` - Настройка Axios и интерсепторов.
*   `src/components` - Переиспользуемые компоненты (Layout, Navbar).
*   `src/features` - Redux слайсы (Auth, Tasks).
*   `src/pages` - Компоненты страниц.
*   `src/store` - Конфигурация Redux Store.
*   `src/types` - TypeScript интерфейсы.
