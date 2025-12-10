import React from 'react'
import ClassCard from '../components/ClassCard'

const sample = [
  {title: 'Intro to English', level: 'Beginner', schedule: 'Mon & Wed 6pm', desc: 'Start with basics: alphabet, pronunciation, simple conversation.'},
  {title: 'Conversational English', level: 'Intermediate', schedule: 'Tue & Thu 7pm', desc: 'Practice speaking and listening with real topics.'},
  {title: 'Business English', level: 'Advanced', schedule: 'Sat 10am', desc: 'Professional communication, emails, and presentations.'}
]

export default function Classes(){
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Our Classes</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {sample.map((c, i)=> (
          <ClassCard
            key={i}
            {...c}
            className="animate-fade-up transform transition-shadow hover:shadow-lg hover:scale-[1.02]"
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
