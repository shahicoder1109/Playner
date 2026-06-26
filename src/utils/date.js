export const DAYS = ['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba']
export const MONS = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr']

export const QUOTES = [
  { t: 'Barcha buyuk yutuqlar vaqt talab qiladi.', a: '— Maya Angelou' },
  { t: 'Oddiyligi — bu eng yuqori mukammallik.', a: '— Leonardo da Vinci' },
  { t: "U ishondi — va uddaladi.", a: '— R.S. Grey' },
  { t: 'Kun ketadi, amal qoladi.', a: "— O'zbek maqoli" },
  { t: 'Har tongni yangi imkoniyat deb bil.', a: "— O'zbek maqoli" },
  { t: 'Muvaffaqiyat — bu har kuni oz-ozdan oldinga qilgan qadamlar yig\'indisi.', a: '— Robert Collier' },
  { t: "Bugun qilmagan ishingni ertaga qil dema.", a: "— O'zbek maqoli" },
]

export function formatDate(date = new Date()) {
  return `${date.getDate()} ${MONS[date.getMonth()]} ${date.getFullYear()}`
}

export function formatSavedDate(value) {
  if (!value) return ''
  const d = new Date(value)
  if (isNaN(d.getTime())) return ''
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${d.getDate()} ${MONS[d.getMonth()]} ${d.getFullYear()} ${h}:${m}`
}

export function getDaysInMonth(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}
