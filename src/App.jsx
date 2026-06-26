// src/App.jsx
import { useState, useEffect, useRef } from 'react';
import AOS from 'aos';
import { Sun, Grid2x2, Trophy, BookOpen } from 'lucide-react';

import PageToday     from './pages/PageToday';
import PageHabits    from './pages/PageHabits';
import PageChallenge from './pages/PageChallenge';
import PageReflect   from './pages/PageReflect';

import {
  DAYS, MONS, now,
  loadData, loadHistory, saveLS, saveHistory,
  mergeState, fmtDate,
} from './lib/constants';

const TABS = [
  { id: 'today',     label: 'Bugun',    Icon: Sun       },
  { id: 'habits',    label: 'Odatlar',  Icon: Grid2x2   },
  { id: 'challenge', label: 'Challenge',Icon: Trophy    },
  { id: 'reflect',   label: 'Tahlil',   Icon: BookOpen  },
];

export default function App() {
  const [state,    setState]    = useState(() => mergeState(loadData()));
  const [history,  setHistoryS] = useState(loadHistory);
  const [toast,    setToast]    = useState({ show: false, msg: 'Saqlandi ✦' });
  const timerRef = useRef(null);

  useEffect(() => {
    AOS.init({ once: true, offset: 30, easing: 'ease-out-cubic' });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [state.activePage]);

  function showToast(msg = 'Saqlandi ✦') {
    clearTimeout(timerRef.current);
    setToast({ show: true, msg });
    timerRef.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2500);
  }

  function handleSave() {
    const data = { ...state, lastSaved: new Date().toISOString() };
    saveLS(data);
    const h = [{ savedAt: data.lastSaved, data }, ...history].slice(0, 20);
    saveHistory(h);
    setHistoryS(h);
    setState(data);
    showToast('Saqlandi ✦');
  }

  function restoreSnapshot(entry) {
    if (!entry?.data) return;
    setState(mergeState(entry.data));
    showToast('Tiklandi');
  }

  function deleteEntry(i) {
    const h = history.filter((_, j) => j !== i);
    saveHistory(h); setHistoryS(h);
    showToast("Yozuv o'chirildi");
  }

  function clearHistory() {
    saveHistory([]); setHistoryS([]);
    showToast("Saqlanganlar o'chirildi");
  }

  return (
    <div style={{ maxWidth: 780, margin: '0 auto' }}>
      {/* Header */}
      <header data-aos="fade-down" data-aos-duration="600"
        style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'20px 20px 0' }}>
        <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(26px,6vw,40px)',
          fontWeight:300, letterSpacing:6, color:'var(--beige)', textTransform:'uppercase' }}>
          Play<em style={{ color:'var(--gold)', fontStyle:'normal' }}>ner</em>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(13px,3vw,19px)',
            fontStyle:'italic', color:'var(--beige-2)' }}>{DAYS[now.getDay()]}</div>
          <div style={{ fontSize:10, letterSpacing:2, color:'var(--text-dim)', textTransform:'uppercase', marginTop:2 }}>
            {now.getDate()} {MONS[now.getMonth()]} {now.getFullYear()}
          </div>
          {state.lastSaved && (
            <div style={{ fontSize:9.5, color:'var(--text-dim)', marginTop:6 }}>
              Saqlandi: {fmtDate(state.lastSaved)}
            </div>
          )}
        </div>
      </header>

      {/* Nav */}
      <nav data-aos="fade-down" data-aos-delay="80"
        style={{ margin:'20px 20px 0', display:'flex', gap:2,
          background:'rgba(232,220,200,.04)', border:'1px solid var(--border)',
          borderRadius:14, overflow:'hidden' }}>
        {TABS.map(({ id, label, Icon }) => (
          <button key={id} className={`tab-btn ${state.activePage===id?'active':''}`}
            onClick={() => setState(p => ({ ...p, activePage: id }))}>
            <Icon size={14} />
            {label}
          </button>
        ))}
      </nav>

      {/* Save history */}
      <div data-aos="fade-up" data-aos-delay="120"
        style={{ margin:'14px 20px 0', display:'flex', flexDirection:'column', gap:8 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
          <span style={{ fontSize:10, letterSpacing:1, textTransform:'uppercase', color:'var(--text-dim)' }}>
            Saqlanganlar
          </span>
          {history.length > 0 && (
            <button onClick={clearHistory}
              style={{ background:'rgba(105,117,101,.1)', border:'1px solid rgba(232,220,200,.14)',
                color:'var(--beige)', borderRadius:8, padding:'6px 10px', fontSize:11, cursor:'pointer' }}>
              O'chirish
            </button>
          )}
        </div>
        {history.length === 0
          ? <div style={{ fontSize:12, color:'var(--text-dim)' }}>Hozircha saqlangan yo'q</div>
          : (
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {history.map((item, i) => (
                <div key={i} style={{ display:'flex', gap:4, alignItems:'center' }}>
                  <button onClick={() => restoreSnapshot(item)}
                    style={{ background:'rgba(105,117,101,.1)', border:'1px solid rgba(232,220,200,.14)',
                      color:'var(--beige)', borderRadius:8, padding:'7px 10px', fontSize:11, cursor:'pointer' }}>
                    {fmtDate(item.savedAt)}
                  </button>
                  <button onClick={() => deleteEntry(i)}
                    style={{ background:'rgba(105,117,101,.08)', border:'1px solid rgba(232,220,200,.1)',
                      color:'var(--text-dim)', borderRadius:8, padding:'7px 8px', fontSize:13, fontWeight:700, cursor:'pointer' }}>
                    ×
                  </button>
                </div>
              ))}
            </div>
          )
        }
      </div>

      {/* Pages */}
      <main style={{ padding:'22px 16px 100px' }}>
        {state.activePage==='today'     && <PageToday     state={state} setState={setState} />}
        {state.activePage==='habits'    && <PageHabits    state={state} setState={setState} />}
        {state.activePage==='challenge' && <PageChallenge state={state} setState={setState} />}
        {state.activePage==='reflect'   && <PageReflect   state={state} setState={setState} />}
      </main>

      {/* Bottom bar */}
      <div style={{ position:'fixed', bottom:0, left:0, right:0,
        background:'var(--navy)', borderTop:'1px solid var(--border)',
        padding:'10px 20px', zIndex:50, display:'flex', justifyContent:'center',
        backdropFilter:'blur(10px)' }}>
        <button className="save-btn" onClick={handleSave}>Saqlash</button>
      </div>

      {/* Toast */}
      <div className={`toast ${toast.show?'show':''}`}>{toast.msg}</div>
    </div>
  );
}
