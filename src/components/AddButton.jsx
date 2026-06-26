import React from 'react'
import { Plus } from 'lucide-react'

export default function AddButton({ onClick, label = "Qo'shish" }) {
  return (
    <button
      onClick={onClick}
      className="w-full mt-3.5 py-2.5 flex items-center justify-center gap-1.5 bg-transparent border border-dashed border-[rgba(105,117,101,0.6)] rounded-[10px] text-[#697565] font-jost text-[13px] font-normal cursor-pointer transition-all duration-200 hover:bg-[rgba(105,117,101,0.12)] hover:border-[#697565]"
    >
      <Plus size={14} />
      {label}
    </button>
  )
}
