// ── Date helpers ──────────────────────────────────────────────────────────
export const DAYS  = ['Yakshanba','Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba'];
export const MONS  = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
export const MOODS = ['😔','😐','🙂','😊','✨'];
export const STARS = ['⭐','⭐','⭐','⭐','⭐'];

export const DEF_HABITS = ['Namoz','Kitob','Sport','Erta turish','Suv','Til o\'rganish'];

export const SCHED_TIMES = ['06:00','07:00','08:00','09:00','10:00','12:00','14:00','16:00','18:00','20:00','21:00'];

export const QUOTES = [
  { t: 'Barcha buyuk yutuqlar vaqt talab qiladi.', a: '— Maya Angelou' },
  { t: 'Oddiyligi — bu eng yuqori mukammallik.',   a: '— Leonardo da Vinci' },
  { t: 'U ishondi — va uddaladi.',                 a: '— R.S. Grey' },
  { t: 'Kun ketadi, amal qoladi.',                 a: "— O'zbek maqoli" },
  { t: 'Har tongni yangi imkoniyat deb bil.',      a: '— Uzbek maqoli' },
];

export const STORAGE_KEY = 'playneer-data';
export const HISTORY_KEY = 'playneer-history';

export const now  = new Date();
export const dInM = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

export function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return '';
  return `${d.getDate()} ${MONS[d.getMonth()]} ${d.getFullYear()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}

// ── LocalStorage ──────────────────────────────────────────────────────────
export function loadData()    { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; } }
export function loadHistory() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; } }
export function saveLS(data)  { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
export function saveHistory(h){ localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); }

// ── Default state ─────────────────────────────────────────────────────────
export function defaultState() {
  return {
    activePage:  'today',
    mood:        -1,
    rateMood:    -1,
    schedule:    Array(SCHED_TIMES.length).fill(''),
    priorities:  ['','',''],
    focus:       '',
    water:       0,
    morningTodos:[
      {text:'',done:false},{text:'',done:false},
      {text:'',done:false},{text:'',done:false},
    ],
    todos:[
      {text:'',done:false},{text:'',done:false},{text:'',done:false},
      {text:'',done:false},{text:'',done:false},
    ],
    notes:       '',
    habits: {
      names: DEF_HABITS.slice(),
      cells: Array(DEF_HABITS.length * dInM).fill(false),
    },
    weeklyTodos: [{text:'',done:false},{text:'',done:false},{text:'',done:false}],
    chName:      '50 Days Glow Up',
    chStart:     now.toISOString().split('T')[0],
    chDays:      '50',
    chDone:      [],
    rules:       [{text:''},{text:''},{text:''}],
    reflGood:    '',
    reflLearn:   '',
    reflTmrw:    '',
    gratitudes:  ['','',''],
    lastSaved:   null,
  };
}

export function mergeState(saved) {
  const def = defaultState();
  if (!saved) return def;
  return { ...def, ...saved };
}
