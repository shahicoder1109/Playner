import React from 'react'
import { Check } from 'lucide-react'

export default function TodoRow({ item, onChange, placeholder = 'Yozing...' }) {
  const toggle = () => onChange({ ...item, done: !item.done })
  const setText = (e) => onChange({ ...item, text: e.target.value })

  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-[rgba(232,220,200,0.12)] last:border-0">
      <button
        onClick={toggle}
        className={`w-5 h-5 rounded-[5px] flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
          item.done
            ? 'bg-[#697565] border-[#697565]'
            : 'border border-[rgba(232,220,200,0.22)] hover:border-[#697565]'
        }`}
      >
        {item.done && <Check size={11} color="#181C14" strokeWidth={3} />}
      </button>
      <input
        value={item.text}
        onChange={setText}
        placeholder={placeholder}
        className={`flex-1 text-sm font-light bg-transparent border-none outline-none font-jost ${
          item.done ? 'line-through text-[rgba(232,220,200,0.5)]' : 'text-[#e8dcc8]'
        }`}
      />
    </div>
  )
}
