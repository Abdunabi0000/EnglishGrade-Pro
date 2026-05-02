# EnglishGrade Pro — Texnik Topshiriq (TZ)

**Hujjat raqami:** TZ-EGP-2025-001  
**Versiya:** 1.0  
**Sana:** 2025-yil, may  
**Holat:** Tasdiqlangan  
**Mijoz:** Ta'lim muassasasi  
**Ishlab chiquvchi:** Dastur ishlab chiqish guruhi  

---

## Mundarija

1. [Umumiy ma'lumot](#1-umumiy-malumot)
2. [Funksional talablar](#2-funksional-talablar)
3. [Texnik talablar](#3-texnik-talablar)
4. [Foydalanuvchi interfeysi talablari](#4-foydalanuvchi-interfeysi-talablari)
5. [Xavfsizlik talablari](#5-xavfsizlik-talablari)
6. [Joriy etish rejasi](#6-joriy-etish-rejasi)
7. [Cheklovlar va risklar](#7-cheklovlar-va-risklar)
8. [Qabul qilish mezonlari](#8-qabul-qilish-mezonlari)
9. [Atamalar lug'ati](#9-atamalar-lugati)
10. [Tasdiqlash va imzolar](#10-tasdiqlash-va-imzolar)

---

## 1. Umumiy ma'lumot

### 1.1. Loyiha nomi va maqsadi

**Tizim nomi:** EnglishGrade Pro — Ingliz tili o'qituvchilari uchun topshiriqlarni baholash axborot tizimi

**Tizim maqsadi:** Ingliz tili o'qituvchilariga o'quvchilarning topshiriqlarini tizimli, ob'ektiv va samarali baholash imkonini beruvchi, sun'iy intellekt (AI) yordamida avtomatik fikr-mulohaza shakllantiruvchi zamonaviy veb-ilova yaratish.

### 1.2. Muammo va zarurat

Hozirgi kunda ingliz tili o'qituvchilari quyidagi muammolarga duch kelmoqda:

- Topshiriqlarni baholash uchun yagona standart mezon (rubric) yo'qligi
- O'quvchilar bo'yicha tarix va statistika yuritishning qiyinligi
- Har bir o'quvchiga individual fikr-mulohaza yozish uchun ko'p vaqt sarflanishi
- Sinf va guruhlar bo'yicha umumiy tahlil va hisobotlar tayyorlashning og'irligi
- Qog'oz-qalam usulining samarasi past ekanligi va ma'lumotlar yo'qolib ketish xavfi

### 1.3. Yechim

EnglishGrade Pro tizimi yuqoridagi muammolarni quyidagi yo'l bilan hal etadi:

- Standartlashtirilgan 5 mezonli rubric asosida baholash
- Barcha ma'lumotlarni markazlashtirilgan holda saqlash va boshqarish
- Anthropic Claude AI modeli yordamida avtomatik, o'zbek tilidagi fikr-mulohaza generatsiya qilish
- Real vaqtda statistika va tahlil hisobotlari

### 1.4. Ishtirokchilar

| Rol | Vakil | Javobgarligi |
|-----|-------|-------------|
| Buyurtmachi | Ta'lim muassasasi rahbariyati | Talablarni tasdiqlash, qabul qilish |
| Asosiy foydalanuvchi | Ingliz tili o'qituvchilari | Kundalik foydalanish, test qilish |
| Loyiha rahbari | Texnik direktor | Muddatlar va sifatni nazorat qilish |
| Dasturchi | Frontend/Backend guruh | Ishlab chiqish va joriy etish |
| QA mutaxassisi | Sifat nazorati guruhi | Testlash va qabul qilish |

---

## 2. Funksional talablar

### 2.1. Modullar tarkibi

Tizim 5 ta asosiy moduldan iborat:

1. Dashboard (Boshqaruv paneli)
2. O'quvchilar boshqaruvi
3. Topshiriqlar boshqaruvi
4. Baholash moduli
5. Hisobot va tahlil moduli

---

### 2.2. Dashboard moduli

**Tavsif:** Tizimga kirganda ko'rinadigan asosiy ekran. Barcha muhim ko'rsatkichlarni bir joyda ko'rsatadi.

**Funksiyalar:**

- Umumiy statistika kartochkalari: jami o'quvchilar, topshiriqlar, baholangan ishlar, o'rtacha ball
- So'nggi baholashlar ro'yxati (oxirgi 4 ta)
- Ko'nikmalar tahlili grafigi (Writing, Speaking, Reading, Grammar, Vocabulary)
- Topshiriqlarni bajarish holati (progress bar bilan)
- Yangi baholashga tez o'tish tugmasi

---

### 2.3. O'quvchilar boshqaruvi moduli

**Tavsif:** O'quvchilar ma'lumotlar bazasini yaratish va boshqarish.

**Funksiyalar:**

- Yangi o'quvchi qo'shish: ism, familiya, sinf/guruh, daraja
- O'quvchi darajalari: A1 (Beginner), A2 (Elementary), B1 (Pre-Intermediate), B2 (Intermediate), C1 (Upper-Intermediate)
- O'quvchilar ro'yxatini ko'rish — avatar, ism, guruh, daraja, o'rtacha ball, holat
- O'quvchi ma'lumotlarini tahrirlash va o'chirish
- O'rtacha ball avtomatik hisoblanishi (barcha baholar asosida)
- Holat belgilash: A'lo (80%+), Yaxshi (60–79%), Qoniqarli (<60%)

**Ma'lumot maydonlari:**

| Maydon | Turi | Majburiyligi | Izoh |
|--------|------|-------------|------|
| Ism | Matn | Ha | O'quvchi ismi |
| Familiya | Matn | Ha | O'quvchi familiyasi |
| Sinf/Guruh | Matn | Ha | Masalan: 9-A, 10-B |
| Daraja | Ro'yxat | Ha | A1 dan C1 gacha |
| O'rtacha ball | Raqam | Avtomatik | Barcha baholar o'rtachasi |
| Qo'shilgan sana | Sana | Avtomatik | Tizim tomonidan belgilanadi |

---

### 2.4. Topshiriqlar boshqaruvi moduli

**Tavsif:** O'qituvchi tomonidan beriladigan topshiriqlarni yaratish, ko'rish va boshqarish.

**Funksiyalar:**

- Yangi topshiriq yaratish
- Topshiriq turlarini belgilash (Writing, Speaking, Reading, Listening, Grammar, Vocabulary)
- Guruh/sinfga topshiriq bog'lash
- Topshirish muddatini belgilash
- Topshiriq tavsifini kiritish
- Baholangan ishlar sonini ko'rsatish
- Topshiriqni o'chirish

**Ma'lumot maydonlari:**

| Maydon | Turi | Majburiyligi | Izoh |
|--------|------|-------------|------|
| Topshiriq nomi | Matn | Ha | Qisqa, aniq nom |
| Turi | Ro'yxat | Ha | 6 ta tur: Writing, Speaking va boshqalar |
| Guruh/Sinf | Matn | Ha | Qaysi guruhga berilgani |
| Topshirish muddati | Sana | Ha | Oxirgi muddat |
| Tavsif | Matn (ko'p qatorli) | Yo'q | Batafsil ko'rsatma |

---

### 2.5. Baholash moduli

**Tavsif:** Tizimning asosiy va eng muhim moduli. O'qituvchi o'quvchining topshirig'ini 5 ta mezon bo'yicha baholaydi va AI yordamida fikr-mulohaza oladi.

**Funksiyalar:**

- O'quvchi va topshiriqni tanlash
- O'quvchi javobini kiritish (AI tahlil uchun ixtiyoriy)
- 5 mezonli Rubric bo'yicha baholash (har biri 1–4 ball)
- Jami ball va foizni real vaqtda ko'rsatish
- O'qituvchi izohini kiritish
- AI fikr-mulohazasini generatsiya qilish (Claude Sonnet modeli)
- Bahoni saqlash va o'quvchi o'rtacha ballini yangilash

#### 2.5.1. Baholash mezonlari (Rubric)

| Mezon | 4 — Ajoyib | 3 — Yaxshi | 2 — O'rtacha | 1 — Zaif |
|-------|-----------|-----------|------------|---------|
| Grammatika to'g'riligi | Xatolar yo'q | 1–2 kichik xato | Ba'zi xatolar | Ko'p xato |
| Lug'at boyligi | Keng, xilma-xil | Etarli | Cheklangan | Juda kam |
| Mazmun va g'oya | To'liq, aniq | Yaxshi | Qisman | To'liq emas |
| Ravonlik va uslub | Tabiiy, ravon | Asosan ravon | Biroz to'xtab | Qiyin |
| Vazifa bajarish | To'liq bajarilgan | Ko'pchilik | Qisman | Bajarilmagan |

#### 2.5.2. Ball hisoblash formulasi

```
Jami ball  = Barcha 5 mezon ballari yig'indisi  (maks. 20)
Foiz (%)   = (Jami ball / 20) × 100

Baholash shkalasi:
  A'lo        → 80–100%
  Yaxshi      → 60–79%
  Qoniqarli   → 0–59%
```

#### 2.5.3. AI fikr-mulohaza moduli

| Parametr | Qiymat |
|----------|--------|
| Texnologiya | Anthropic Claude API |
| Model | claude-sonnet-4-20250514 |
| Max tokens | 1000 |
| Javob tili | O'zbek tili |
| Kiruvchi ma'lumotlar | O'quvchi nomi, darajasi, topshiriq nomi/turi, o'quvchi matni, rubric ballari |
| Chiquvchi format | 2 jumlalik ijobiy fikr + 2–3 yaxshilanish joyi + 1 amaliy maslahat |
| Uslub | Qo'llab-quvvatlovchi, aniq, motivatsion |

**Prompt tuzilishi:**

```
Siz tajribali ingliz tili o'qituvchisisiz.
O'quvchi: {ism} ({daraja})
Topshiriq: {nomi} ({turi})
O'quvchi matni: {matn}
Rubric ballari:
  - Grammatika: {ball}/4
  - Lug'at: {ball}/4
  - Mazmun: {ball}/4
  - Ravonlik: {ball}/4
  - Vazifa: {ball}/4
Jami: {jami}/20 ({foiz}%)

Iltimos, o'zbek tilida quyidagilarni yozing:
1. 2 jumlalik ijobiy fikr
2. 2–3 yaxshilanishi kerak jihat
3. 1 amaliy maslahat
```

---

### 2.6. Hisobot va tahlil moduli

**Tavsif:** O'qituvchiga o'quvchilar va sinflar bo'yicha to'liq statistika va tahlil ko'rsatadi.

**3 ta ichki tab:**

**Sinf bo'yicha hisobot:**
- O'rtacha ball, a'lo baholar soni, zaif baholar soni
- Baholar taqsimoti (A'lo / Yaxshi / Qoniqarli foizlari progress bar bilan)

**O'quvchi bo'yicha hisobot:**
- Shaxsiy statistika (o'rtacha, eng yuqori ball, baholangan ishlar soni)
- Barcha baholangan topshiriqlar tarixi jadvali

**Ko'nikmalar bo'yicha tahlil:**
- Writing, Speaking, Reading, Grammar, Vocabulary bo'yicha o'rtacha ball
- Har bir ko'nikma uchun progress bar

---

## 3. Texnik talablar

### 3.1. Texnologiyalar steki

| Qatlam | Texnologiya | Versiya | Izoh |
|--------|------------|---------|------|
| Frontend | HTML5 / CSS3 / JavaScript | ES2022+ | Vanilla JS, SPA arxitekturasi |
| UI Framework | Maxsus CSS tizimi | — | CSS o'zgaruvchilar asosida |
| AI Integration | Anthropic Claude API | claude-sonnet-4 | Fikr-mulohaza generatsiyasi |
| Build Tool | Vite | 5.x | Tez bundler |
| Deployment | Vercel / Netlify / AWS | — | Static hosting |
| Version Control | Git + GitHub | — | CI/CD bilan integratsiya |

### 3.2. Frontend talablari

- **Responsive dizayn:** Desktop (1200px+), Tablet (768–1199px), Mobile (320–767px)
- **Brauzer qo'llash:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Sahifa yuklanish tezligi:** LCP < 3 soniya
- **JavaScript xatolarini ushlash:** try/catch barcha API chaqiruvlarida
- **Loading holatlari:** animatsion indikatorlar bilan
- **Xato xabarlari:** foydalanuvchiga tushunarli tilda

### 3.3. API talablari

#### Anthropic Claude API

```
Endpoint : POST https://api.anthropic.com/v1/messages
Model    : claude-sonnet-4-20250514
Max tokens: 1000
Headers  : Content-Type: application/json
           x-api-key: <API_KEY>
           anthropic-version: 2023-06-01
```

**Xato holatlari:**

| HTTP kod | Sabab | Ko'rsatiladigan xabar |
|----------|-------|-----------------------|
| 401 | API kalit noto'g'ri | "Autentifikatsiya xatosi" |
| 429 | Rate limit | "Iltimos, biroz kuting" |
| 500 | Server xatosi | "Server xatosi, qayta urining" |
| Network | Internet yo'q | "Internet aloqasini tekshiring" |

#### API xavfsizligi

- API kaliti faqat server tomonida saqlanishi kerak (production muhitda)
- CORS sozlamalari to'g'ri yo'lga qo'yilishi kerak
- Rate limiting: foydalanuvchi boshiga minutiga maksimal 10 so'rov

### 3.4. Ma'lumotlarni saqlash

| Variant | Afzalligi | Kamchiligi | Tavsiya |
|---------|-----------|-----------|---------|
| Browser localStorage | Oddiy, offline ishlaydi | Faqat lokal, sinxronizatsiya yo'q | MVP uchun |
| Supabase (PostgreSQL) | Real DB, multi-user | Server kerak, sozlash murakkab | Production uchun |
| Firebase Firestore | Real-time, oson integratsiya | Google bog'liqligi | Alternativ |
| PocketBase | Self-hosted, oddiy | Hosting kerak | O'z serverda |

> **Tavsiya:** Birinchi bosqich (MVP) uchun `localStorage`, ikkinchi bosqichda Supabase.

**localStorage ma'lumot tuzilmasi:**

```json
{
  "egp_students": [
    {
      "id": 1,
      "fname": "Jasur",
      "lname": "Toshmatov",
      "cls": "9-A",
      "level": "Intermediate (B2)",
      "avg": 82,
      "createdAt": "2025-05-01"
    }
  ],
  "egp_assignments": [
    {
      "id": 1,
      "name": "My Daily Routine",
      "type": "Writing",
      "cls": "9-A",
      "due": "2025-05-10",
      "desc": "..."
    }
  ],
  "egp_grades": [
    {
      "student": 1,
      "assignment": 1,
      "scores": [4, 3, 3, 4, 3],
      "total": 17,
      "pct": 85,
      "comment": "Very good!",
      "date": "2025-04-28"
    }
  ]
}
```

### 3.5. Unumdorlik talablari

| Ko'rsatkich | Minimal talab | Maqsad |
|-------------|--------------|--------|
| FCP (First Contentful Paint) | < 2 soniya | < 1 soniya |
| LCP (Largest Contentful Paint) | < 3 soniya | < 1.5 soniya |
| AI fikr-mulohaza vaqti | < 15 soniya | < 8 soniya |
| Ma'lumot saqlash | < 200 ms | < 50 ms |
| Bir vaqtda foydalanuvchilar | 10 ta | 50 ta |
| Uptime | 99% | 99.9% |

---

## 4. Foydalanuvchi interfeysi talablari

### 4.1. Dizayn tamoyillari

- **Minimal va toza:** ortiqcha elementlarsiz, faqat keraklisi
- **Asosiy rang:** `#1D9E75` (yashil), fonlar — oq va kulrang
- **Tipografiya:** Arial, 14px asosiy, 1.7 satr oralig'i
- **Chegaralar:** 0.5px, engil, elementlarni ajratish uchun
- **Burchaklar:** 8px (kichik), 12px (kartochkalar)
- **Dark/Light mode:** CSS o'zgaruvchilar orqali avtomatik

### 4.2. Komponentlar

| Komponent | Tavsif | Holatlari |
|-----------|--------|-----------|
| Tugmalar | Primary (yashil), Outlined, Danger | Normal, Hover, Active, Disabled |
| Forma maydonlari | Input, Select, Textarea | Normal, Focus, Error |
| Kartochkalar | Ma'lumot bloklari | Normal, Hover |
| Jadvallar | Ma'lumotlar ro'yxati | Header, Odd/Even row, Hover |
| Progress bar | Foiz ko'rsatkichi | Animatsion to'ldirish |
| Badge | Holat belgilari | Green, Amber, Red, Blue |
| Modal | Tasdiqlash dialoglari | Open, Confirm, Cancel |

### 4.3. Navigatsiya tuzilmasi

```
┌─────────────────────────────────────────────────────────┐
│  EnglishGrade Pro  │ Dashboard │ O'quvchilar │ Topshiriqlar │ Baholash │ Hisobot │
└─────────────────────────────────────────────────────────┘
```

### 4.4. Rang kodlari

```css
--color-primary:     #1D9E75;   /* Asosiy yashil */
--color-primary-dark:#0F6E56;   /* Hover holati */
--color-primary-bg:  #E1F5EE;   /* Yashil fon */
--color-success:     #3B6D11;   /* A'lo (80%+) */
--color-warning:     #854F0B;   /* Yaxshi (60-79%) */
--color-danger:      #A32D2D;   /* Qoniqarli (<60%) */
--color-info:        #185FA5;   /* Axborot */
```

### 4.5. Xabar va bildirishnomalar

| Tur | Rang | Davomiyligi | Yopish |
|-----|------|------------|--------|
| Muvaffaqiyat | Yashil | 3 soniya | Avtomatik |
| Xato | Qizil | Manual | Foydalanuvchi |
| Ogoh qilish | Sariq | Manual | Tasdiqlash kerak |
| Yuklanmoqda | Kulrang | API javobigacha | Avtomatik |

---

## 5. Xavfsizlik talablari

### 5.1. Autentifikatsiya bosqichlari

| Bosqich | Tavsif | Muddat |
|---------|--------|--------|
| MVP | Autentifikatsiya yo'q (mahalliy) | 1-bosqich |
| v1.1 | Email + parol | 2-bosqich |
| v2.0 | SSO (Google Workspace / Microsoft 365) | 3-bosqich |

### 5.2. Ma'lumotlar xavfsizligi

- API kalitlari `.env` faylida saqlanadi, Git repozitoriyasiga yuklanmaydi (`.gitignore`)
- O'quvchi ma'lumotlari GDPR va mahalliy qonunlar talablariga muvofiq
- Eksport qilishda foydalanuvchi tasdiqlovchi dialog ko'rsatiladi
- Muhim amallar (o'chirish) uchun confirm dialogi

### 5.3. Input validatsiya

```javascript
// Client-side validatsiya namunasi
function validateStudent(data) {
  if (!data.fname?.trim()) throw new Error("Ism kiritilmagan");
  if (!data.lname?.trim()) throw new Error("Familiya kiritilmagan");
  if (!data.cls?.trim())   throw new Error("Sinf kiritilmagan");
  if (data.fname.length > 50) throw new Error("Ism juda uzun");
  // XSS himoya: HTML teglarini tozalash
  data.fname = data.fname.replace(/<[^>]*>/g, '');
  return data;
}
```

---

## 6. Joriy etish rejasi

### 6.1. Bosqichlar

| Bosqich | Nomi | Muddati | Asosiy natija |
|---------|------|---------|--------------|
| 1 — MVP | Asosiy funksiyalar | 3 hafta | O'quvchilar, topshiriqlar, baholash, hisobot |
| 2 — AI | Sun'iy intellekt integratsiyasi | 1 hafta | Claude API, avtomatik fikr-mulohaza |
| 3 — DB | Ma'lumotlar bazasi | 2 hafta | Supabase, ma'lumotlar saqlanishi |
| 4 — Auth | Autentifikatsiya | 1 hafta | Login/logout, foydalanuvchilar |
| 5 — Optim | Optimallashtirish | 1 hafta | Tezlik, xavfsizlik, mobile UI |
| 6 — Launch | Ishga tushirish | 1 hafta | Deploy, test, qabul qilish |

**Jami muddat: 9 hafta (taxminan 2.5 oy)**

### 6.2. Fayl tuzilmasi

```
englishgrade-pro/
├── index.html
├── src/
│   ├── main.js              # Kirish nuqtasi
│   ├── pages/
│   │   ├── dashboard.js     # Dashboard moduli
│   │   ├── students.js      # O'quvchilar moduli
│   │   ├── assignments.js   # Topshiriqlar moduli
│   │   ├── grading.js       # Baholash moduli
│   │   └── reports.js       # Hisobot moduli
│   ├── services/
│   │   ├── storage.js       # localStorage boshqaruvi
│   │   ├── ai.js            # Claude API integratsiyasi
│   │   └── stats.js         # Statistika hisoblash
│   ├── components/
│   │   ├── rubric.js        # Rubric komponenti
│   │   ├── table.js         # Jadval komponenti
│   │   └── chart.js         # Grafik komponenti
│   └── styles/
│       ├── base.css         # Asosiy stillar
│       ├── components.css   # Komponentlar
│       └── variables.css    # CSS o'zgaruvchilar
├── .env                     # API kalitlar (gitignore)
├── .gitignore
└── README.md
```

### 6.3. Muhit konfiguratsiyasi

```env
# .env fayli
VITE_ANTHROPIC_API_KEY=sk-ant-...
VITE_APP_VERSION=1.0.0
VITE_APP_ENV=production
```

---

## 7. Cheklovlar va risklar

### 7.1. Texnik cheklovlar

- **localStorage hajmi:** brauzer boshiga 5–10 MB — ko'p ma'lumot bo'lsa DB kerak
- **AI API:** Anthropic rate limits ta'sir qilishi mumkin (tekin rejim uchun limitlar)
- **Offline rejim:** AI funksiyasi internet talab etadi
- **Ko'p foydalanuvchi:** MVP faqat yakka foydalanuvchi uchun mo'ljallangan

### 7.2. Risklar va kamaytirish choralari

| Risk | Ehtimolligi | Ta'siri | Kamaytirish chorasi |
|------|------------|---------|---------------------|
| API kaliti ochiq qolishi | O'rta | Yuqori | Environment variables, server proxy |
| localStorage ma'lumot yo'qolishi | Past | Yuqori | Export funksiyasi, DB migratsiya |
| AI javob sifati pastligi | O'rta | O'rta | Prompt engineering, manual override |
| Brauzer moslashuvi | Past | O'rta | Polyfills, cross-browser test |
| Foydalanuvchi qabul qilmasligi | O'rta | Yuqori | UX tadqiqoti, o'qituvchilar bilan test |

---

## 8. Qabul qilish mezonlari

### 8.1. Funksional testlar

| ID | Test nomi | Kutilayotgan natija | Status |
|----|-----------|---------------------|--------|
| TC-01 | Yangi o'quvchi qo'shish | O'quvchi ro'yxatga qo'shiladi | — |
| TC-02 | Yangi topshiriq yaratish | Topshiriq saqlanadi va ko'rinadi | — |
| TC-03 | Rubric to'ldirish | Ball real vaqtda hisoblanadi | — |
| TC-04 | AI fikr-mulohaza olish | O'zbekcha fikr ko'rsatiladi | — |
| TC-05 | Bahoni saqlash | Baho qayd etiladi, o'rtacha yangilanadi | — |
| TC-06 | Dashboard ko'rsatkichlari | Statistika to'g'ri hisoblanadi | — |
| TC-07 | O'quvchi hisoboti | Barcha baholar ko'rsatiladi | — |
| TC-08 | Ko'nikma tahlili | Progress bar to'g'ri ko'rsatiladi | — |
| TC-09 | O'chirish funksiyasi | Tasdiqlashdan so'ng o'chadi | — |
| TC-10 | Mobil ko'rinish | Barcha sahifalar 375px da to'g'ri | — |

### 8.2. Unumdorlik testlari

| Ko'rsatkich | Minimal daraja | O'lchash usuli |
|-------------|---------------|----------------|
| FCP | < 2 soniya | Chrome DevTools Lighthouse |
| LCP | < 3 soniya | PageSpeed Insights |
| CLS | < 0.1 | Core Web Vitals |
| AI javob vaqti | < 15 soniya | Console timer |
| Lighthouse Score | > 80/100 | Chrome DevTools |

### 8.3. Qabul qilish jarayoni

```
1. Dasturchi → Funksional test o'tkazadi
2. QA mutaxassis → To'liq test scenariylarini bajaradi
3. O'qituvchilar → Foydalanuvchi qabul testi (UAT)
4. Loyiha rahbari → Yakuniy qabul qilish
5. Buyurtmachi → Rasmiy imzolash
```

---

## 9. Atamalar lug'ati

| Atama | Ta'rifi |
|-------|---------|
| TZ (Texnik Topshiriq) | Dasturiy ta'minot yaratish uchun texnik talablar hujjati |
| MVP (Minimum Viable Product) | Minimal lekin ishlaydigan birinchi versiya |
| Rubric | Topshiriqni baholash uchun standart mezonlar to'plami |
| API | Application Programming Interface — dasturlar orasida ma'lumot almashish interfeysi |
| AI | Artificial Intelligence — sun'iy intellekt; Claude Sonnet modeli ishlatiladi |
| SPA | Single Page Application — yagona sahifali ilova |
| FCP | First Contentful Paint — sahifadagi birinchi kontent ko'rinish vaqti |
| LCP | Largest Contentful Paint — eng katta element ko'rinish vaqti |
| CRUD | Create, Read, Update, Delete — asosiy ma'lumot amallari |
| SSO | Single Sign-On — yagona tizimga kirish |
| E2E test | End-to-end — to'liq foydalanuvchi yo'lini sinash |
| UAT | User Acceptance Testing — foydalanuvchi qabul testi |
| Deployment | Dasturni real serverlarga joylashtirish |
| Rate limit | API so'rovlari soni cheklovi |

---

## 10. Tasdiqlash va imzolar

Ushbu Texnik Topshiriq quyidagi tomonlar tomonidan ko'rib chiqilgan va tasdiqlangan:

| Rol | Ism Familiya | Imzo | Sana |
|-----|-------------|------|------|
| Buyurtmachi vakili | | _______________ | ________ |
| Loyiha rahbari | | _______________ | ________ |
| Texnik arxitektor | | _______________ | ________ |
| QA rahbari | | _______________ | ________ |

---

*— Hujjat tugadi —*

> **Versiya tarixi:**
> - v1.0 (2025-05-02) — Dastlabki versiya yaratildi 