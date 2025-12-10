import React from 'react'

export default function TeacherCard({name, bio, subjects, className, style}){
  return (
    <div className={`border rounded p-4 bg-white shadow-sm ${className || ''}`} style={style}>
      <div className="font-semibold text-lg">{name}</div>
      <div className="text-sm text-gray-500 mb-2">{subjects}</div>
      <p className="text-gray-700">{bio}</p>
    </div>
  )
}
