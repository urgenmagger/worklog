# Worklog — журнал работ на строительном объекте

Тестовое приложение для учёта выполненных строительных работ. Прораб может добавлять записи, просматривать журнал, фильтровать по дате и удалять записи. Данные сохраняются в PostgreSQL.

## Реализованный функционал

- [x] Список записей журнала
- [x] Добавление записи
- [x] Валидация обязательных полей
- [x] Сохранение данных в PostgreSQL
- [x] Справочник видов работ
- [x] Фильтр по дате
- [x] Удаление записи
- [x] Запуск через Docker Compose

## Стек

| Часть          | Технологии                  |
| -------------- | --------------------------- |
| Frontend       | React, TypeScript, Vite     |
| Backend        | Node.js, Express, TypeScript |
| Database       | PostgreSQL                  |
| ORM            | Prisma                      |
| Infrastructure | Docker, Docker Compose      |

## Почему выбран такой стек

- **React + TypeScript** — типизированный UI с предсказуемым поведением.
- **Vite** — быстрый dev-сервер и простая сборка.
- **Express** — минималистичный REST API для тестового задания.
- **Prisma** — типобезопасная работа с PostgreSQL и управление миграциями.
- **PostgreSQL** — полноценная реляционная БД, данные не теряются при перезапуске.
- **Docker Compose** — запуск всего проекта одной командой.

## Структура проекта

```
worklog/
├── docker-compose.yml
├── README.md
├── backend/
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── src/
│       ├── index.ts
│       ├── prisma.ts
│       └── routes/
│           ├── health.routes.ts
│           ├── workTypes.routes.ts
│           └── workLogs.routes.ts
└── frontend/
    ├── package.json
    ├── vite.config.ts
    └── src/
        ├── api/
        │   └── worklogApi.ts
        ├── components/
        │   ├── WorkLogForm.tsx
        │   ├── WorkLogFilters.tsx
        │   └── WorkLogTable.tsx
        ├── types/
        │   └── worklog.ts
        ├── App.tsx
        ├── main.tsx
        └── index.css
```

## Запуск проекта

### Основной способ: Docker Compose

```bash
docker-compose up --build
```

После запуска:

| Сервис        | URL                                 |
| ------------- | ----------------------------------- |
| Frontend      | http://localhost:5173               |
| Backend API   | http://localhost:3001               |
| Health check  | http://localhost:3001/api/health    |

### Локальный запуск для разработки

Перед запуском убедиться, что PostgreSQL доступен на `localhost:5432` (можно поднять только БД через `docker-compose up postgres`).

**Backend:**

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev          # http://localhost:3001
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev          # http://localhost:5173
```

Vite проксирует запросы `/api` на `http://localhost:3001` (настроено в `vite.config.ts`).

**Примечание:** для Docker используется хост `postgres`, для локального запуска — `localhost`. В файле `backend/.env` строка подключения должна быть `DATABASE_URL=postgresql://worklog:worklog@localhost:5432/worklog`.

## Prisma / база данных

Все команды выполняются из папки `backend/`:

```bash
npx prisma migrate dev       # применить миграции
npx prisma db seed           # заполнить справочник видов работ
npx prisma studio            # открыть GUI для просмотра данных
```

## API endpoints

| Метод   | URL                                           | Описание                    |
| ------- | --------------------------------------------- | --------------------------- |
| GET     | `/api/health`                                 | Проверка backend            |
| GET     | `/api/work-types`                             | Список видов работ          |
| GET     | `/api/work-logs`                              | Все записи журнала          |
| GET     | `/api/work-logs?dateFrom=...&dateTo=...`      | Записи с фильтром по дате   |
| POST    | `/api/work-logs`                              | Создать запись              |
| DELETE  | `/api/work-logs/:id`                          | Удалить запись              |

Пример `POST /api/work-logs`:

```json
{
  "date": "2026-05-25",
  "workTypeId": "cmpl3m3os000071w2c8lg5gqt",
  "volume": 24,
  "performerName": "Иванов Иван"
}
```

## Модель данных

**WorkType** (справочник видов работ):

| Поле      | Тип      | Примечание        |
| --------- | -------- | ----------------- |
| id        | String   | CUID              |
| name      | String   | уникальное        |
| unit      | String   | единица измерения |
| createdAt | DateTime |                   |

**WorkLog** (запись журнала):

| Поле          | Тип      | Примечание               |
| ------------- | -------- | ------------------------ |
| id            | String   | CUID                     |
| date          | DateTime | дата выполнения          |
| volume        | Float    | объём работ              |
| performerName | String   | исполнитель              |
| workTypeId    | String   | внешний ключ к WorkType  |
| createdAt     | DateTime |                          |
| updatedAt     | DateTime |                          |

WorkLog связан с WorkType через `workTypeId`, поэтому единица измерения (`unit`) хранится в справочнике видов работ, а не дублируется в каждой записи.

## Проверка работы

1. Запустить проект: `docker-compose up --build`.
2. Открыть http://localhost:5173.
3. Добавить запись журнала через форму.
4. Убедиться, что запись появилась в таблице.
5. Отфильтровать записи по дате — нажать «Применить».
6. Нажать «Сбросить» — должны вернуться все записи.
7. Удалить запись кнопкой «Удалить».
8. Обновить страницу — данные сохраняются в PostgreSQL.

## Что можно улучшить дальше

- Редактирование записи
- Пагинация для большого количества записей
- Авторизация и роли пользователей
- Сортировка по колонкам таблицы
- Тесты (unit, integration, e2e)
