import React from 'react'

export default function ClassCard({title, level, schedule, desc, className, style}){
  return (
    <article className={`border rounded p-4 bg-white shadow-sm ${className || ''}`} style={style}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="text-sm text-gray-500 mb-2">{level} • {schedule}</div>
      <p className="text-gray-700">{desc}</p>
    </article>
  )
}
