// src/pages/PageChallenge.jsx
import React from 'react';
import { Card, CardTitle, AddBtn, PageHeader } from '../components/ui';

export default function PageChallenge({ state, setState }) {
  const total = parseInt(state.chDays) || 50;
  const done  = new Set(state.chDone);
  const pct   = Math.round(done.size / total * 100);

  const toggleDay  = (d) => {
    const s = new Set(state.chDone);
    s.has(d) ? s.delete(d) : s.add(d);
    setState(p => ({ ...p, chDone: Array.from(s) }));
  };
  const changeRule = (i,v) => setState(p => ({ ...p, rules: p.rules.map((x,j)=>j===i?{text:v}:x) }));
  const addRule    = ()    => setState(p => ({ ...p, rules: [...p.rules, {text:''}] }));

  return (
    <div className="page-enter">
      <PageHeader>Challenge Tracker</PageHeader>

      <Card>
        {/* Meta */}
        <div style={{ display:'flex', gap:16, flexWrap:'wrap', marginBottom:20 }}>
          {[
            { label:'Challenge nomi', node:
              <input value={state.chName} onChange={e=>setState(p=>({...p,chName:e.target.value}))}
                placeholder="50 Days Glow Up"
                style={{ background:'transparent', border:'none', borderBottom:'1px solid var(--border-2)',
                  color:'var(--beige)', fontFamily:"'Cormorant Garamond',serif", fontSize:17, padding:'4px 0', minWidth:160, width:'100%' }} />
            },
            { label:'Boshlanish', node:
              <input type="date" value={state.chStart} onChange={e=>setState(p=>({...p,chStart:e.target.value}))}
                style={{ background:'transparent', border:'none', borderBottom:'1px solid var(--border-2)',
                  color:'var(--beige)', fontFamily:"'Cormorant Garamond',serif", fontSize:17, padding:'4px 0', colorScheme:'dark' }} />
            },
            { label:'Kunlar', node:
              <select value={state.chDays} onChange={e=>setState(p=>({...p,chDays:e.target.value,chDone:[]}))}
                style={{ background:'var(--navy-2)', border:'none', borderBottom:'1px solid var(--border-2)',
                  color:'var(--beige)', fontFamily:"'Cormorant Garamond',serif", fontSize:17, padding:'4px 0', cursor:'pointer', appearance:'none' }}>
                {['30','50','75','100'].map(v=><option key={v} value={v}>{v} kun</option>)}
              </select>
            },
          ].map(({label,node}) => (
            <div key={label} style={{ display:'flex', flexDirection:'column', gap:4 }}>
              <span style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'var(--text-dim)' }}>{label}</span>
              {node}
            </div>
          ))}
        </div>

        {/* Progress */}
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
          <div style={{ flex:1, height:5, background:'rgba(232,220,200,.08)', borderRadius:6, overflow:'hidden' }}>
            <div className="prog-fill" style={{ height:'100%', width:`${pct}%`,
              background:'linear-gradient(to right,var(--navy-2),var(--gold))', borderRadius:6 }} />
          </div>
          <div style={{ fontSize:12, color:'var(--text-dim)', letterSpacing:1, whiteSpace:'nowrap' }}>
            {done.size} / {total}
          </div>
        </div>

        {/* Day circles */}
        <div className="ch-grid" style={{ display:'grid', gridTemplateColumns:'repeat(10,1fr)', gap:'clamp(4px,1.5vw,8px)' }}>
          {[...Array(total)].map((_,i) => {
            const d = i+1; const isDone = done.has(d);
            return (
              <div key={d} className={`day-circ ${isDone?'done':''} ${d===1?'today-ring':''}`}
                onClick={()=>toggleDay(d)}>
                {d}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Rules */}
      <Card aosDelay={80}>
        <CardTitle>Qoidalar</CardTitle>
        {state.rules.map((rule,i) => (
          <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'9px 0',
            borderBottom: i<state.rules.length-1 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--gold)', flexShrink:0, marginTop:6 }} />
            <input value={rule.text} onChange={e=>changeRule(i,e.target.value)}
              placeholder={`Qoida ${i+1}:`}
              style={{ flex:1, background:'transparent', border:'none', color:'var(--beige)', fontSize:13.5, fontWeight:300 }} />
          </div>
        ))}
        <AddBtn onClick={addRule} label="+ Qoida qo'shish" />
      </Card>
    </div>
  );
}
