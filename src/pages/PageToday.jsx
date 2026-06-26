// src/pages/PageToday.jsx
import React from 'react';
import { Card, CardTitle, TodoRow, AddBtn, MoodRow } from '../components/ui';
import { DAYS, MONS, MOODS, SCHED_TIMES, now } from '../lib/constants';

export default function PageToday({ state, setState }) {
  const curH = now.getHours();

  const updSchedule  = (i, v) => setState(p => { const s=[...p.schedule]; s[i]=v; return{...p,schedule:s}; });
  const updPriority  = (i, v) => setState(p => { const s=[...p.priorities]; s[i]=v; return{...p,priorities:s}; });
  const toggleMorning= (i)    => setState(p => ({ ...p, morningTodos: p.morningTodos.map((x,j)=>j===i?{...x,done:!x.done}:x) }));
  const changeMorning= (i, v) => setState(p => ({ ...p, morningTodos: p.morningTodos.map((x,j)=>j===i?{...x,text:v}:x) }));
  const toggleTodo   = (i)    => setState(p => ({ ...p, todos: p.todos.map((x,j)=>j===i?{...x,done:!x.done}:x) }));
  const changeTodo   = (i, v) => setState(p => ({ ...p, todos: p.todos.map((x,j)=>j===i?{...x,text:v}:x) }));
  const addTodo      = ()     => setState(p => ({ ...p, todos: [...p.todos, {text:'',done:false}] }));
  const addMorning   = ()     => setState(p => ({ ...p, morningTodos: [...p.morningTodos, {text:'',done:false}] }));
  const fillWater    = (i)    => setState(p => ({ ...p, water: p.water===i+1 ? i : i+1 }));

  return (
    <div className="page-enter">
      {/* Date bar */}
      <div
        data-aos="fade-down" data-aos-duration="500"
        style={{
          background: 'var(--gold)', borderRadius: 14, padding: '18px 22px',
          marginBottom: 16, display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        }}
      >
        <div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(22px,6vw,34px)', fontStyle:'italic', color:'var(--navy)', lineHeight:1 }}>
            {DAYS[now.getDay()]}
          </div>
          <div style={{ fontSize:11, letterSpacing:2, color:'rgba(24,28,20,.7)', marginTop:4, textTransform:'uppercase' }}>
            {now.getDate()} {MONS[now.getMonth()]} {now.getFullYear()}
          </div>
        </div>
        <div>
          <div style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'rgba(24,28,20,.65)', marginBottom:8 }}>
            Bugungi kayfiyat
          </div>
          <MoodRow moods={MOODS} selected={state.mood} onPick={i => setState(p=>({...p,mood:i}))} />
        </div>
      </div>

      {/* 2-col */}
      <div className="grid-2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        {/* Schedule */}
        <Card aosDelay={50}>
          <CardTitle>Kun jadvali</CardTitle>
          {SCHED_TIMES.map((t, i) => (
            <div key={t} style={{ display:'flex', alignItems:'center', gap:12, padding:'9px 0',
              borderBottom: i < SCHED_TIMES.length-1 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontSize:11, letterSpacing:1, width:38, flexShrink:0,
                color: parseInt(t)===curH ? 'var(--gold)' : 'var(--text-dim)',
                fontWeight: parseInt(t)===curH ? 600 : 400 }}>{t}</span>
              <input value={state.schedule[i]} onChange={e=>updSchedule(i,e.target.value)}
                placeholder="—"
                style={{ flex:1, background:'transparent', border:'none', color:'var(--beige)', fontSize:13.5, fontWeight:300 }} />
            </div>
          ))}
        </Card>

        {/* Right column */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {/* Top 3 */}
          <Card aosDelay={80}>
            <CardTitle>Asosiy 3 ta</CardTitle>
            {[0,1,2].map(i => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'9px 0',
                borderBottom: i<2 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width:22, height:22, borderRadius:'50%', background:'var(--gold)',
                  color:'var(--navy)', fontSize:11, fontWeight:600, display:'flex',
                  alignItems:'center', justifyContent:'center', flexShrink:0 }}>{i+1}</div>
                <input value={state.priorities[i]} onChange={e=>updPriority(i,e.target.value)}
                  placeholder={i===0?'Eng muhimi...':i===1?'Ikkinchisi...':'Uchinchisi...'}
                  style={{ flex:1, background:'transparent', border:'none', color:'var(--beige)', fontSize:13.5, fontWeight:300 }} />
              </div>
            ))}
            <div style={{ display:'flex', alignItems:'baseline', gap:10, marginTop:14, paddingTop:14, borderTop:'1px solid var(--border)' }}>
              <span style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'var(--text-dim)', whiteSpace:'nowrap' }}>Kun so'zi</span>
              <input value={state.focus} onChange={e=>setState(p=>({...p,focus:e.target.value}))}
                placeholder="masalan: sabr"
                style={{ flex:1, background:'transparent', border:'none', borderBottom:'1px solid var(--border-2)',
                  color:'var(--gold)', fontFamily:"'Cormorant Garamond',serif", fontSize:18, fontStyle:'italic', paddingBottom:2 }} />
            </div>
          </Card>

          {/* Water */}
          <Card aosDelay={110}>
            <CardTitle>Suv</CardTitle>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:8 }}>
              {[...Array(8)].map((_,i) => (
                <span key={i} className={`wcup ${i<state.water?'on':''}`} onClick={()=>fillWater(i)}>💧</span>
              ))}
            </div>
            <div style={{ fontSize:11, letterSpacing:1.5, textTransform:'uppercase', color:'var(--text-dim)' }}>
              {state.water} / 8 stakan
            </div>
          </Card>

          {/* Morning */}
          <Card aosDelay={140}>
            <CardTitle>Ertalabki rutin</CardTitle>
            {state.morningTodos.map((item,i) => (
              <TodoRow key={i} item={item}
                placeholder={i===0?'Namoz / meditatsiya':i===1?'Mashq / yoga':i===2?"Kitob o'qish":'Boshqa...'}
                onToggle={()=>toggleMorning(i)} onChange={v=>changeMorning(i,v)} />
            ))}
            <AddBtn onClick={addMorning} />
          </Card>
        </div>
      </div>

      {/* Todos */}
      <Card aosDelay={100}>
        <CardTitle>Bugungi vazifalar</CardTitle>
        {state.todos.map((item,i) => (
          <TodoRow key={i} item={item} placeholder="Vazifa..." onToggle={()=>toggleTodo(i)} onChange={v=>changeTodo(i,v)} />
        ))}
        <AddBtn onClick={addTodo} label="+ Vazifa qo'shish" />
      </Card>

      {/* Notes */}
      <Card aosDelay={120}>
        <CardTitle>Eslatmalar</CardTitle>
        <textarea className="notes-ta" rows={5} placeholder="Fikrlar, eslatmalar..."
          value={state.notes} onChange={e=>setState(p=>({...p,notes:e.target.value}))}
          style={{ width:'100%', background:'transparent', border:'none', color:'var(--beige)',
            fontSize:13.5, fontWeight:300, resize:'none', minHeight:100 }} />
      </Card>
    </div>
  );
}
