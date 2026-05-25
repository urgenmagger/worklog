# Журнал работ на строительном объекте

Тестовое задание. Базовая болванка fullstack-проекта.

## Стек

- **Frontend**: Vite + React + TypeScript
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **DevOps**: Docker Compose

Выбран как типовой стек для быстрой разработки: Vite — быстрый dev-сервер и сборка, Express — минималистичный фреймворк, Prisma — типобезопасная работа с БД, PostgreSQL — надёжная реляционная база.

## Запуск

```bash
docker-compose up --build
```

## URL

| Сервис        | URL                           |
| ------------- | ----------------------------- |
| Frontend      | http://localhost:5173         |
| Backend API   | http://localhost:3001         |
| Health check  | http://localhost:3001/api/health |

## Prisma (ручные команды)

Выполнять из папки `backend/`:

```bash
# Генерация клиента после изменения schema.prisma
npx prisma generate

# Создание миграции
npx prisma migrate dev --name <название>

# Сидирование БД вручную
npx prisma db seed

# Студия для просмотра данных
npx prisma studio
```
