import React from 'react'

export default function Card({ children, className = '', aosDelay = 0, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-[rgba(232,220,200,0.12)] bg-[#3C3D37] p-5 md:p-6 mb-4 transition-[border-color] duration-200 focus-within:border-[rgba(232,220,200,0.22)] ${className}`}
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      data-aos-duration="400"
      {...props}
    >
      {children}
    </div>
  )
}
