import React from 'react'

export default function CardTitle({ children, className = '' }) {
  return (
    <div className={`font-cormorant text-lg md:text-xl font-normal text-[#e8dcc8] tracking-wide mb-4 flex items-center gap-2.5 ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-[#697565] flex-shrink-0" />
      {children}
    </div>
  )
}
