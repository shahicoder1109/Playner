// src/pages/PageHabits.jsx
import React from 'react';
import { Card, CardTitle, TodoRow, AddBtn, PageHeader } from '../components/ui';
import { MONS, now, dInM } from '../lib/constants';

export default function PageHabits({ state, setState }) {
  const toggleCell = (r, c) => setState(p => {
    const cells = [...p.habits.cells];
    cells[r * dInM + c] = !cells[r * dInM + c];
    return { ...p, habits: { ...p.habits, cells } };
  });
  const changeName = (i, v) => setState(p => {
    const names = [...p.habits.names]; names[i] = v;
    return { ...p, habits: { ...p.habits, names } };
  });
  const addHabit = () => setState(p => ({
    ...p, habits: {
      names: [...p.habits.names, ''],
      cells: [...p.habits.cells, ...Array(dInM).fill(false)],
    },
  }));
  const toggleWeekly = (i) => setState(p => ({ ...p, weeklyTodos: p.weeklyTodos.map((x,j)=>j===i?{...x,done:!x.done}:x) }));
  const changeWeekly = (i,v)=> setState(p => ({ ...p, weeklyTodos: p.weeklyTodos.map((x,j)=>j===i?{...x,text:v}:x) }));
  const addWeekly    = ()   => setState(p => ({ ...p, weeklyTodos: [...p.weeklyTodos, {text:'',done:false}] }));

  return (
    <div className="page-enter">
      <PageHeader right={`${MONS[now.getMonth()]} ${now.getFullYear()}`}>Odatlar kuzatuvi</PageHeader>

      <Card>
        <div style={{ fontSize:10, letterSpacing:1.5, textTransform:'uppercase', color:'var(--text-dim)', marginBottom:14 }}>
          Har kuni bajargan odatni belgilang
        </div>
        <div className="habit-wrap">
          <table style={{ borderCollapse:'collapse', minWidth:520, width:'100%' }}>
            <thead>
              <tr>
                <th style={{ textAlign:'left', paddingLeft:4, minWidth:110, fontSize:10, fontWeight:500,
                  letterSpacing:0.5, color:'var(--text-dim)', padding:'6px 3px' }}>Odat</th>
                {[...Array(dInM)].map((_,d) => (
                  <th key={d} style={{ fontSize:10, fontWeight:500, letterSpacing:0.5,
                    color: d+1===now.getDate() ? 'var(--gold)' : 'var(--text-dim)',
                    padding:'6px 3px', textAlign:'center' }}>{d+1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {state.habits.names.map((name,r) => (
                <tr key={r} style={{ background: r%2===1 ? 'rgba(232,220,200,.02)' : 'transparent' }}>
                  <td style={{ padding:'5px 3px', minWidth:110, textAlign:'left' }}>
                    <input value={name} onChange={e=>changeName(r,e.target.value)} placeholder="Odat..."
                      style={{ background:'transparent', border:'none', color:'var(--beige)', fontSize:13, fontWeight:400, width:'100%' }} />
                  </td>
                  {[...Array(dInM)].map((_,c) => (
                    <td key={c} style={{ padding:'5px 3px', textAlign:'center' }}>
                      <div className={`hcell ${state.habits.cells[r*dInM+c]?'done':''}`}
                        onClick={()=>toggleCell(r,c)}
                        style={{ margin:'0 auto' }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="add-btn" onClick={addHabit}
          style={{ display:'inline-flex', alignItems:'center', gap:6,
            padding:'8px 18px', borderRadius:8, marginTop:14, width:'auto' }}>
          + Odat qo'shish
        </button>
      </Card>

      <Card aosDelay={80}>
        <CardTitle>Haftalik maqsadlar</CardTitle>
        {state.weeklyTodos.map((item,i) => (
          <TodoRow key={i} item={item} placeholder="Bu hafta..."
            onToggle={()=>toggleWeekly(i)} onChange={v=>changeWeekly(i,v)} />
        ))}
        <AddBtn onClick={addWeekly} />
      </Card>
    </div>
  );
}
