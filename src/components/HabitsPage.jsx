import React, { useMemo } from 'react'
import { Plus } from 'lucide-react'
import Card from './Card'
import CardTitle from './CardTitle'
import PageHeader from './PageHeader'
import TodoRow from './TodoRow'
import AddButton from './AddButton'
import { MONS, getDaysInMonth } from '../utils/date'

const now = new Date()
const dInM = getDaysInMonth(now)
const DEF_HABITS = ['Namoz','Kitob','Sport','Erta turish','Suv',"Til o'rganish"]

export default function HabitsPage({ state, setState }) {
  const habits = state.habits || DEF_HABITS.map(name => ({ name, cells: Array(dInM).fill(false) }))

  const setHabits = (habits) => setState(p => ({ ...p, habits }))

  const addHabit = () => {
    setHabits([...habits, { name: '', cells: Array(dInM).fill(false) }])
  }

  const updateHabitName = (idx, name) => {
    const updated = [...habits]
    updated[idx] = { ...updated[idx], name }
    setHabits(updated)
  }

  const toggleCell = (rowIdx, dayIdx) => {
    const updated = [...habits]
    const cells = [...updated[rowIdx].cells]
    cells[dayIdx] = !cells[dayIdx]
    updated[rowIdx] = { ...updated[rowIdx], cells }
    setHabits(updated)
  }

  const updateWeekly = (idx, item) => {
    const list = [...(state.weeklyTodos || [])]
    list[idx] = item
    setState(p => ({ ...p, weeklyTodos: list }))
  }
  const addWeekly = () => setState(p => ({ ...p, weeklyTodos: [...(p.weeklyTodos || []), { text: '', done: false }] }))

  const dayNumbers = useMemo(() => Array.from({ length: dInM }, (_, i) => i + 1), [])

  return (
    <div className="animate-fadeUp">
      <PageHeader
        title="Odatlar kuzatuvi"
        right={`${MONS[now.getMonth()]} ${now.getFullYear()}`}
      />

      <Card>
        <p className="text-[11px] tracking-[1.5px] uppercase text-[rgba(232,220,200,0.75)] mb-3.5">Har kuni bajargan odatni belgilang</p>
        <div className="overflow-x-auto -webkit-overflow-scrolling-touch">
          <table className="border-collapse min-w-[520px] w-full">
            <thead>
              <tr>
                <th className="text-left text-[10px] font-medium tracking-[0.5px] text-[rgba(232,220,200,0.75)] px-1 py-1.5 min-w-[110px]">Odat</th>
                {dayNumbers.map(d => (
                  <th
                    key={d}
                    className={`text-[10px] font-medium tracking-[0.5px] text-center px-0.5 py-1.5 ${d === now.getDate() ? 'text-[#697565]' : 'text-[rgba(232,220,200,0.75)]'}`}
                  >{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {habits.map((habit, rowIdx) => (
                <tr key={rowIdx} className={rowIdx % 2 === 1 ? 'bg-[rgba(232,220,200,0.03)]' : ''}>
                  <td className="px-1 py-1.5">
                    <input
                      value={habit.name}
                      onChange={e => updateHabitName(rowIdx, e.target.value)}
                      placeholder="Odat..."
                      className="bg-transparent border-none text-[#e8dcc8] text-[13px] font-normal outline-none w-full font-jost"
                      style={{ fontFamily: 'Jost, sans-serif', color: '#e8dcc8', background: 'transparent', border: 'none', outline: 'none' }}
                    />
                  </td>
                  {dayNumbers.map(d => (
                    <td key={d} className="px-0.5 py-1.5 text-center">
                      <div
                        onClick={() => toggleCell(rowIdx, d - 1)}
                        className={`hcell${habit.cells[d-1] ? ' done' : ''}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button
          onClick={addHabit}
          className="inline-flex items-center gap-1.5 bg-transparent border border-dashed border-[rgba(105,117,101,0.6)] text-[#697565] font-jost text-[12px] tracking-[0.5px] px-[18px] py-2 rounded-lg cursor-pointer mt-3.5 transition-all duration-200 hover:bg-[rgba(105,117,101,0.15)] hover:border-[#697565] hover:text-[#e8dcc8]"
        >
          <Plus size={12} /> Odat qo'shish
        </button>
      </Card>

      {/* Weekly goals */}
      <Card aosDelay={100}>
        <CardTitle>Haftalik maqsadlar</CardTitle>
        {(state.weeklyTodos || [{ text:'', done:false },{ text:'', done:false },{ text:'', done:false }]).map((item, i) => (
          <TodoRow
            key={i}
            item={item}
            onChange={updated => updateWeekly(i, updated)}
            placeholder="Bu hafta..."
          />
        ))}
        <AddButton onClick={addWeekly} />
      </Card>
    </div>
  )
}
