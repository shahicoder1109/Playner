# Playner — React + Vite + Tailwind CSS + Lucide + AOS

Kundalik rejalashtiruvchi ilova O'zbek tilida.

## Texnologiyalar
- **React 18** — UI framework
- **Vite 5** — build tool
- **Tailwind CSS 3** — utility-first CSS
- **Lucide React** — ikonlar (Sun, Grid2x2, Trophy, BookOpen)
- **AOS (Animate On Scroll)** — scroll animatsiyalari
- **localStorage** — ma'lumotlarni saqlash

## O'rnatish

```bash
# Papkaga kiring
cd playner-vite

# Paketlarni o'rnating
npm install

# Dev server ishga tushiring
npm run dev

# Production build
npm run build
```

## Struktura

```
src/
├── lib/
│   └── constants.js     # konstantalar, helper funksiyalar, default state
├── components/
│   └── ui.jsx           # Card, CardTitle, TodoRow, AddBtn, MoodRow, PageHeader
├── pages/
│   ├── PageToday.jsx    # Bugun sahifasi
│   ├── PageHabits.jsx   # Odatlar kuzatuvi
│   ├── PageChallenge.jsx# Challenge tracker
│   └── PageReflect.jsx  # Kunlik tahlil
├── App.jsx              # Asosiy app, nav, save/history logic
├── main.jsx             # Entry point
└── index.css            # Tailwind + CSS variables + global styles
```

## Sahifalar

### ☀ Bugun
- Kun jadvali (06:00 — 21:00), joriy soat highlight
- Asosiy 3 ta vazifa + kun so'zi
- Suv tracker (8 stakan)
- Ertalabki rutin checklist
- Asosiy todo list
- Eslatmalar (chiziqli textarea)

### ◈ Odatlar
- Oylik habit tracker jadvali
- Haftalik maqsadlar

### ◇ Challenge
- 30/50/75/100 kunlik challenge tracker
- Progress bar
- Qoidalar ro'yxati

### ✦ Tahlil
- Kunlik reflection (yaxshi bo'lgani, o'rgangani, ertaga)
- Minnatdorlik uchun 3 ta qator
- Kun bahosi (⭐ rating)
- Kunlik iqtibos

## Customization

`src/lib/constants.js` faylida:
- `DEF_HABITS` — standart odatlar ro'yxatini o'zgartiring
- `QUOTES` — iqtiboslar ro'yxatini to'ldiring
- `SCHED_TIMES` — jadval vaqtlarini o'zgartiring

`src/index.css` faylida CSS o'zgaruvchilarni o'zgartiring:
```css
:root {
  --navy:   #181C14;  /* asosiy fon */
  --gold:   #697565;  /* accent rang */
  --beige:  #e8dcc8;  /* matn rangi */
}
```
