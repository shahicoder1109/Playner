// src/pages/PageReflect.jsx
import React from 'react';
import { Card, CardTitle, MoodRow, PageHeader } from '../components/ui';
import { QUOTES, STARS, now } from '../lib/constants';

const ReflTA = ({ value, onChange, placeholder, rows=4 }) => (
  <textarea rows={rows} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
    style={{ width:'100%', background:'transparent', border:'1px solid var(--border)',
      borderRadius:10, padding:'13px 14px', color:'var(--beige)', fontSize:13.5,
      fontWeight:300, resize:'none', minHeight:88, lineHeight:1.7, transition:'border-color 0.2s' }}
    onFocus={e=>e.target.style.borderColor='var(--border-2)'}
    onBlur={e=>e.target.style.borderColor='var(--border)'} />
);

export default function PageReflect({ state, setState }) {
  const q = QUOTES[now.getDate() % QUOTES.length];
  const changeGrat = (i,v) => { const g=[...state.gratitudes]; g[i]=v; setState(p=>({...p,gratitudes:g})); };

  return (
    <div className="page-enter">
      <PageHeader>Kunlik tahlil</PageHeader>

      <Card>
        <CardTitle>Bugun nima yaxshi bo'ldi?</CardTitle>
        <ReflTA value={state.reflGood} onChange={v=>setState(p=>({...p,reflGood:v}))}
          placeholder="Bugungi 3 ta yaxshi narsa..." />
      </Card>

      <div className="grid-2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <Card>
          <CardTitle>O'rganganim</CardTitle>
          <ReflTA value={state.reflLearn} onChange={v=>setState(p=>({...p,reflLearn:v}))}
            placeholder="Bugun nimani o'rgandim..." />
        </Card>
        <Card>
          <CardTitle>Ertaga</CardTitle>
          <ReflTA value={state.reflTmrw} onChange={v=>setState(p=>({...p,reflTmrw:v}))}
            placeholder="Ertaga nima qilaman..." />
        </Card>
      </div>

      <Card aosDelay={80}>
        <CardTitle>Minnatdorlik</CardTitle>
        {[0,1,2].map(i => (
          <div key={i} style={{ display:'flex', alignItems:'baseline', gap:10, padding:'9px 0',
            borderBottom: i<2 ? '1px solid var(--border)' : 'none' }}>
            <span style={{ fontSize:10, letterSpacing:2, color:'var(--gold)', fontWeight:500, width:20, flexShrink:0 }}>
              {String(i+1).padStart(2,'0')}
            </span>
            <input value={state.gratitudes[i]} onChange={e=>changeGrat(i,e.target.value)}
              placeholder="Bugun shukr aytaman..."
              style={{ flex:1, background:'transparent', border:'none', color:'var(--beige)', fontSize:13.5, fontWeight:300 }} />
          </div>
        ))}
        <div style={{ marginTop:18, paddingTop:16, borderTop:'1px solid var(--border)' }}>
          <div style={{ fontSize:10, letterSpacing:2, textTransform:'uppercase', color:'var(--text-dim)', marginBottom:10 }}>
            Kun bahosi
          </div>
          <MoodRow moods={STARS} selected={state.rateMood} onPick={i=>setState(p=>({...p,rateMood:i}))} />
        </div>
      </Card>

      {/* Quote */}
      <div className="quote-block" data-aos="fade-up" data-aos-delay="100"
        style={{ background:'rgba(60,61,55,0.55)', borderRadius:14,
          padding:'clamp(20px,4vw,32px)', textAlign:'center',
          position:'relative', overflow:'hidden',
          border:'1px solid var(--border)', marginBottom:14,
          backdropFilter:'blur(6px)' }}>
        <div style={{ fontFamily:"'Cormorant Garamond',serif",
          fontSize:'clamp(15px,3.5vw,21px)', fontStyle:'italic',
          fontWeight:300, color:'var(--beige)', lineHeight:1.65, position:'relative' }}>
          "{q.t}"
        </div>
        <div style={{ fontSize:11, letterSpacing:2.5, textTransform:'uppercase',
          color:'var(--beige-2)', marginTop:14, opacity:0.7 }}>
          {q.a}
        </div>
      </div>
    </div>
  );
}
