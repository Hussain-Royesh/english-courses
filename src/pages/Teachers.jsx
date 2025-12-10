import React from 'react'
import TeacherCard from '../components/TeacherCard'

const teachers = [
  {name: 'Anna Smith', subjects: 'Beginner & Conversational', bio: '5 years teaching experience. Focus on conversation and confidence.'},
  {name: 'Mark Johnson', subjects: 'Business English', bio: 'Specializes in professional communication and presentations.'},
  {name: 'Linda Park', subjects: 'Pronunciation', bio: 'Helps students with clear, natural pronunciation.'}
]

export default function Teachers(){
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Our Teachers</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {teachers.map((t, i)=> (
          <TeacherCard
            key={i}
            {...t}
            className="animate-fade-up transform transition-shadow hover:shadow-lg hover:scale-[1.02]"
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
