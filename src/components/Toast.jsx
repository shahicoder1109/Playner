import React, { useEffect, useState } from 'react'

export default function Toast({ message, show }) {
  return (
    <div
      className={`fixed bottom-[72px] left-1/2 -translate-x-1/2 bg-[#e8dcc8] text-[#181C14] font-jost text-[13px] font-medium tracking-[0.5px] px-6 py-2.5 rounded-full z-50 whitespace-nowrap pointer-events-none transition-all duration-300 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transform: `translateX(-50%) translateY(${show ? '0' : '30px'})` }}
    >
      {message}
    </div>
  )
}
