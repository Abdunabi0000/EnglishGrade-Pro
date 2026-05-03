# EnglishGrade Pro

> Ingliz tili o'qituvchilari uchun topshiriqlarni baholash axborot tizimi

## 🚀 Ishga tushirish

### 1. Backend (API server)
```bash
cd backend
cp .env.example .env
# .env fayliga ANTHROPIC_API_KEY ni kiriting
npm install
npm run dev
# → http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

---

## 📁 Folder tuzilmasi

```
kenayim/
├── frontend/               # Vanilla JS + Vite SPA
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.js         # Router (kirish nuqtasi)
│       ├── pages/
│       │   ├── dashboard.js
│       │   ├── students.js
│       │   ├── assignments.js
│       │   ├── grading.js
│       │   └── reports.js
│       ├── services/
│       │   ├── storage.js  # localStorage (Student/Assignment/Grade CRUD)
│       │   └── ai.js       # Backend AI proxy chaqiruvi
│       ├── utils/
│       │   └── helpers.js  # Validation, toast, modal, formatters
│       └── styles/
│           ├── variables.css
│           ├── base.css
│           └── components.css
│
└── backend/                # Node.js + Express API proxy
    ├── .env.example
    └── src/
        ├── server.js       # Express app
        ├── routes/ai.js    # POST /api/ai/feedback
        └── controllers/
            └── aiController.js  # Anthropic Claude SDK
```

## 🔑 Muhim konfiguratsiya

`.env` faylini `.env.example` dan yarating:
```env
ANTHROPIC_API_KEY=sk-ant-...   # Anthropic dashboard dan oling
PORT=5000
ALLOWED_ORIGIN=http://localhost:3000
```

## 🏗️ Modullar

| Modul | URL | Tavsif |
|-------|-----|--------|
| Dashboard | `#dashboard` | Statistika, so'nggi baholar |
| O'quvchilar | `#students` | CRUD, qidirish, filtrlash |
| Topshiriqlar | `#assignments` | CRUD, muddat, tur |
| Baholash | `#grading` | 5 mezonli rubric + AI |
| Hisobotlar | `#reports` | Sinf / O'quvchi / Ko'nikmalar |
