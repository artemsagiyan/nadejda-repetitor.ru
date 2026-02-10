# nadejda-repetitor.ru

Лендинг репетитора Надежды Ивановны (физика и математика) + backend для отправки заявок **в Telegram**.

## Что внутри

- `public/` — статический сайт (HTML/CSS/JS), форма заявки отправляет данные на backend.
- `server/` — Node.js (Express): `/api/contact` валидирует и отправляет сообщение в Telegram Bot API.
- Секреты **не хранятся в коде** — только в `.env`.

## Быстрый старт (локально)

1) Требования: Node.js 18+.

2) Установка:

```bash
cd server
npm i
cp env.example .env
```

3) Заполните `/server/.env`.

Подсказки:
- Если хотите просто посмотреть сайт без настроек Telegram — поставьте `ENABLE_TELEGRAM=false`.
- Если не используете Telegram-ссылки на лендинге — ничего дополнительно настраивать не нужно.

4) Запуск:

```bash
cd server
npm run dev
```

Откройте `http://localhost:3000`.

## Запуск на сервере (рекомендуется Docker)

1) Требования: Docker + Docker Compose.

2) На сервере:

```bash
cp server/env.example server/.env
nano server/.env
docker compose up -d --build
```

Сайт будет доступен на `http://<server-ip>:3000`.

## Настройка Telegram

Нужно:
- создать бота у `@BotFather`
- получить `TELEGRAM_BOT_TOKEN`
- узнать `TELEGRAM_CHAT_ID` (у вас уже есть `1289752347`)

## Безопасность

- `.env` не коммитим (он в `.gitignore`).
- На endpoint стоит rate-limit + honeypot поле в форме.

## Структура проекта

```
nadejda-repetitor.ru/
├── public/                 # Статические файлы сайта
│   ├── index.html         # Главная страница
│   ├── styles.css         # Стили
│   ├── app.js            # JavaScript
│   ├── assets/           # Изображения и другие ресурсы
│   └── robots.txt        # Для поисковиков
├── server/                # Backend
│   ├── src/
│   │   ├── index.js      # Основной сервер
│   │   ├── config.js     # Конфигурация
│   │   ├── validators.js # Валидация форм
│   │   └── notify.js     # Отправка в Telegram
│   ├── package.json
│   ├── Dockerfile
│   └── env.example       # Пример конфигурации
├── docker-compose.yml    # Docker Compose
└── README.md
```