import React from 'react'

export default function PageHeader({ title, right }) {
  return (
    <div className="flex items-center gap-3 mb-5" data-aos="fade-down" data-aos-duration="400">
      <h2 className="font-cormorant text-2xl md:text-3xl italic font-light text-[#e8dcc8] whitespace-nowrap">{title}</h2>
      <div className="flex-1 h-px bg-[rgba(232,220,200,0.12)]" />
      {right && <div className="text-[13px] text-[rgba(232,220,200,0.75)]">{right}</div>}
    </div>
  )
}
