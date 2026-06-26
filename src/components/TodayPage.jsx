import React from 'react'
import { Droplets } from 'lucide-react'
import Card from './Card'
import CardTitle from './CardTitle'
import TodoRow from './TodoRow'
import AddButton from './AddButton'
import { DAYS, MONS } from '../utils/date'

const now = new Date()
const SCHEDULE_TIMES = ['06:00','07:00','08:00','09:00','10:00','12:00','14:00','16:00','18:00','20:00','21:00']
const MOODS = ['😔','😐','🙂','😊','✨']

export default function TodayPage({ state, setState }) {
  const updateSchedule = (idx, val) => {
    const s = [...state.schedule]
    s[idx] = val
    setState(p => ({ ...p, schedule: s }))
  }
  const updatePriority = (idx, val) => {
    const p = [...state.priorities]
    p[idx] = val
    setState(prev => ({ ...prev, priorities: p }))
  }
  const updateTodo = (listKey, idx, item) => {
    const list = [...state[listKey]]
    list[idx] = item
    setState(p => ({ ...p, [listKey]: list }))
  }
  const addTodo = (listKey) => {
    setState(p => ({ ...p, [listKey]: [...p[listKey], { text: '', done: false }] }))
  }
  const fillWater = (i) => {
    const level = state.water === i + 1 ? i : i + 1
    setState(p => ({ ...p, water: level }))
  }

  return (
    <div className="animate-fadeUp">
      {/* Date Bar */}
      <div
        className="bg-[#697565] rounded-2xl px-5 py-4 mb-4 flex items-center justify-between flex-wrap gap-3"
        data-aos="fade-down" data-aos-duration="400"
      >
        <div>
          <div className="font-cormorant text-3xl md:text-4xl italic text-[#181C14] leading-none">
            {DAYS[now.getDay()]}
          </div>
          <div className="text-xs tracking-[2px] text-[rgba(232,220,200,0.7)] mt-1 uppercase">
            {now.getDate()} {MONS[now.getMonth()]} {now.getFullYear()}
          </div>
        </div>
        <div>
          <div className="text-[10px] tracking-[2px] uppercase text-[rgba(232,220,200,0.6)] mb-2">Bugungi kayfiyat</div>
          <div className="flex gap-1.5">
            {MOODS.map((m, i) => (
              <button
                key={i}
                onClick={() => setState(p => ({ ...p, mood: i }))}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[18px] transition-all duration-200 border ${
                  state.mood === i
                    ? 'bg-[rgba(232,220,200,0.2)] border-[#e8dcc8] scale-110'
                    : 'bg-[rgba(232,220,200,0.08)] border-[rgba(232,220,200,0.2)] hover:scale-115 hover:border-[#e8dcc8]'
                }`}
              >{m}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Schedule */}
        <Card aosDelay={50}>
          <CardTitle>Kun jadvali</CardTitle>
          {SCHEDULE_TIMES.map((time, idx) => {
            const h = parseInt(time)
            const isNow = h === now.getHours()
            return (
              <div key={time} className="flex items-center gap-3 py-2.5 border-b border-[rgba(232,220,200,0.12)] last:border-0">
                <span className={`text-[11px] tracking-[1px] w-10 flex-shrink-0 ${isNow ? 'text-[#697565] font-semibold' : 'text-[rgba(232,220,200,0.75)]'}`}>
                  {time}
                </span>
                <input
                  value={state.schedule[idx] || ''}
                  onChange={e => updateSchedule(idx, e.target.value)}
                  placeholder="—"
                  className="flex-1 text-sm font-light"
                  style={{ background: 'transparent', border: 'none', color: '#e8dcc8', outline: 'none', fontFamily: 'Jost, sans-serif' }}
                />
              </div>
            )
          })}
        </Card>

        <div className="flex flex-col gap-4">
          {/* Top 3 */}
          <Card aosDelay={100}>
            <CardTitle>Asosiy 3 ta</CardTitle>
            {[0,1,2].map(i => (
              <div key={i} className="flex items-center gap-3 py-2.5 border-b border-[rgba(232,220,200,0.12)] last:border-0">
                <div className="w-5 h-5 rounded-full bg-[#697565] text-[#181C14] text-[11px] font-semibold flex items-center justify-center flex-shrink-0">{i+1}</div>
                <input
                  value={state.priorities[i] || ''}
                  onChange={e => updatePriority(i, e.target.value)}
                  placeholder={i === 0 ? 'Eng muhimi...' : i === 1 ? 'Ikkinchisi...' : 'Uchinchisi...'}
                  className="flex-1 text-sm font-light"
                  style={{ background: 'transparent', border: 'none', color: '#e8dcc8', outline: 'none', fontFamily: 'Jost, sans-serif' }}
                />
              </div>
            ))}
            <div className="flex items-baseline gap-2.5 mt-3.5 pt-3.5 border-t border-[rgba(232,220,200,0.12)]">
              <span className="text-[10px] tracking-[2px] uppercase text-[rgba(232,220,200,0.75)] whitespace-nowrap">Kun so'zi</span>
              <input
                value={state.focus || ''}
                onChange={e => setState(p => ({ ...p, focus: e.target.value }))}
                placeholder="masalan: sabr"
                className="flex-1 border-b border-[rgba(232,220,200,0.22)] pb-0.5 text-[18px] italic text-[#697565]"
                style={{ background: 'transparent', outline: 'none', fontFamily: '"Cormorant Garamond", serif', color: '#697565' }}
              />
            </div>
          </Card>

          {/* Water */}
          <Card className="!py-4 !px-5" aosDelay={150}>
            <CardTitle className="!mb-2"><Droplets size={14} className="text-[#697565]" />Suv</CardTitle>
            <div className="flex gap-2 flex-wrap my-3">
              {Array.from({length: 8}, (_, i) => (
                <span
                  key={i}
                  onClick={() => fillWater(i)}
                  className={`text-2xl cursor-pointer transition-all duration-200 select-none ${i < state.water ? '' : 'grayscale opacity-30'}`}
                  style={i < state.water ? {} : {}}
                >💧</span>
              ))}
            </div>
            <div className="text-[11px] tracking-[1.5px] uppercase text-[rgba(232,220,200,0.75)]">{state.water} / 8 stakan</div>
          </Card>

          {/* Morning routine */}
          <Card aosDelay={200}>
            <CardTitle>Ertalabki rutin</CardTitle>
            {state.morningTodos.map((item, i) => (
              <TodoRow
                key={i}
                item={item}
                onChange={(updated) => updateTodo('morningTodos', i, updated)}
                placeholder="Namoz / meditatsiya"
              />
            ))}
            <AddButton onClick={() => addTodo('morningTodos')} />
          </Card>
        </div>
      </div>

      {/* Main todos */}
      <Card aosDelay={250}>
        <CardTitle>Bugungi vazifalar</CardTitle>
        {state.todoMain.map((item, i) => (
          <TodoRow
            key={i}
            item={item}
            onChange={(updated) => updateTodo('todoMain', i, updated)}
            placeholder="Vazifa..."
          />
        ))}
        <AddButton onClick={() => addTodo('todoMain')} label="Vazifa qo'shish" />
      </Card>

      {/* Notes */}
      <Card aosDelay={300}>
        <CardTitle>Eslatmalar</CardTitle>
        <textarea
          value={state.notes || ''}
          onChange={e => setState(p => ({ ...p, notes: e.target.value }))}
          rows={6}
          placeholder="Fikrlar, eslatmalar..."
          className="w-full resize-none text-sm font-light min-h-[110px] notes-lined"
          style={{ background: 'transparent', border: 'none', color: '#e8dcc8', outline: 'none', fontFamily: 'Jost, sans-serif' }}
        />
      </Card>
    </div>
  )
}
