# NEXUS Full-Stack

Современный одностраничный Full-Stack проект.

## Stack

Frontend:

- HTML
- CSS
- JavaScript

Backend:

- Python
- FastAPI
- SQLAlchemy
- Pydantic

Database:

- SQLite

---

## Structure

```text
NEXUS-FULLSTACK/

├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── nexus.db
│
├── .env
├── .gitignore
└── README.md
```

---

## API

| Метод | Путь | Доступ |
|---|---|---|
| GET | `/api/health` | публично |
| POST | `/api/messages` | публично (форма на сайте) |
| GET | `/api/messages` | только администратор |

Сообщения содержат имена и email посетителей, поэтому читать их может только администратор.
Задайте переменную окружения `ADMIN_TOKEN` (локально в `backend/.env`, на Render: Environment → Add Environment Variable):

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Запрос:

```bash
curl -H "Authorization: Bearer <ADMIN_TOKEN>" https://<your-api>.onrender.com/api/messages
```

Если `ADMIN_TOKEN` не задан, чтение сообщений отключено (404).
