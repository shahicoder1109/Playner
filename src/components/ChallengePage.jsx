import React, { useEffect, useMemo } from 'react'
import Card from './Card'
import CardTitle from './CardTitle'
import PageHeader from './PageHeader'
import AddButton from './AddButton'

export default function ChallengePage({ state, setState }) {
  const ch = state.challenge || { name: '50 Days Glow Up', start: new Date().toISOString().split('T')[0], days: 50, done: [] }
  const rules = state.rules || ['','','']
  const doneDays = useMemo(() => new Set(ch.done || []), [ch.done])
  const total = parseInt(ch.days || 50)
  const pct = Math.round(doneDays.size / total * 100)

  const update = (key, val) => setState(p => ({ ...p, challenge: { ...(p.challenge || ch), [key]: val } }))

  const toggleDay = (d) => {
    const next = new Set(doneDays)
    next.has(d) ? next.delete(d) : next.add(d)
    update('done', Array.from(next))
  }

  const updateRule = (idx, val) => {
    const updated = [...rules]
    updated[idx] = val
    setState(p => ({ ...p, rules: updated }))
  }
  const addRule = () => setState(p => ({ ...p, rules: [...(p.rules || []), ''] }))

  const dayNumbers = useMemo(() => Array.from({ length: total }, (_, i) => i + 1), [total])

  return (
    <div className="animate-fadeUp">
      <PageHeader title="Challenge Tracker" />

      <Card>
        {/* Meta */}
        <div className="flex gap-4 flex-wrap mb-5">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] tracking-[2px] uppercase text-[rgba(232,220,200,0.75)]">Challenge nomi</span>
            <input
              value={ch.name || ''}
              onChange={e => update('name', e.target.value)}
              placeholder="50 Days Glow Up"
              className="border-b border-[rgba(232,220,200,0.22)] pb-1 min-w-[160px] text-[17px] font-cormorant text-[#e8dcc8]"
              style={{ background: 'transparent', border: 'none', borderBottom: '1px solid rgba(232,220,200,0.22)', outline: 'none', color: '#e8dcc8', fontFamily: '"Cormorant Garamond", serif', fontSize: '17px' }}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] tracking-[2px] uppercase text-[rgba(232,220,200,0.75)]">Boshlanish</span>
            <input
              type="date"
              value={ch.start || ''}
              onChange={e => update('start', e.target.value)}
              className="border-b border-[rgba(232,220,200,0.22)] pb-1 text-[17px] font-cormorant text-[#e8dcc8]"
              style={{ background: 'transparent', border: 'none', borderBottom: '1px solid rgba(232,220,200,0.22)', outline: 'none', color: '#e8dcc8', fontFamily: '"Cormorant Garamond", serif', fontSize: '17px', colorScheme: 'dark' }}
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] tracking-[2px] uppercase text-[rgba(232,220,200,0.75)]">Kunlar</span>
            <select
              value={ch.days || 50}
              onChange={e => update('days', e.target.value)}
              className="border-b border-[rgba(232,220,200,0.22)] pb-1 text-[17px] font-cormorant text-[#e8dcc8] cursor-pointer"
              style={{ background: '#3C3D37', border: 'none', borderBottom: '1px solid rgba(232,220,200,0.22)', outline: 'none', color: '#e8dcc8', fontFamily: '"Cormorant Garamond", serif', fontSize: '17px', appearance: 'none' }}
            >
              <option value="30">30 kun</option>
              <option value="50">50 kun</option>
              <option value="75">75 kun</option>
              <option value="100">100 kun</option>
            </select>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-[5px] bg-[rgba(232,220,200,0.08)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: 'linear-gradient(to right, #181C14, #697565)' }}
            />
          </div>
          <span className="text-xs text-[rgba(232,220,200,0.75)] tracking-[1px] whitespace-nowrap">{doneDays.size} / {total}</span>
        </div>

        {/* Grid */}
        <div
          className="grid gap-[5px] md:gap-2.5"
          style={{ gridTemplateColumns: `repeat(${Math.min(10, total)}, 1fr)` }}
        >
          {dayNumbers.map(d => (
            <div
              key={d}
              onClick={() => toggleDay(d)}
              className={`day-circ ${doneDays.has(d) ? 'done' : ''} ${d === 1 && !doneDays.has(1) ? 'today-ring' : ''}`}
            >{d}</div>
          ))}
        </div>
      </Card>

      {/* Rules */}
      <Card aosDelay={100}>
        <CardTitle>Qoidalar</CardTitle>
        {rules.map((rule, i) => (
          <div key={i} className="flex items-start gap-3 py-2.5 border-b border-[rgba(232,220,200,0.12)] last:border-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#697565] flex-shrink-0 mt-[6px]" />
            <input
              value={rule}
              onChange={e => updateRule(i, e.target.value)}
              placeholder={`Qoida ${i+1}:`}
              className="flex-1 text-sm font-light text-[#e8dcc8]"
              style={{ background: 'transparent', border: 'none', outline: 'none', color: '#e8dcc8', fontFamily: 'Jost, sans-serif', fontSize: '14px', fontWeight: '300' }}
            />
          </div>
        ))}
        <AddButton onClick={addRule} label="Qoida qo'shish" />
      </Card>
    </div>
  )
}
