import React from 'react'
import { Link } from 'react-router-dom'
import Chatbot from '../components/Chatbot'
import ClassCard from '../components/ClassCard'
import TeacherCard from '../components/TeacherCard'

export default function Home(){
  return (
    <div className="space-y-8 animate-page-fade">
      <section className="bg-gradient-to-r from-blue-50 to-white rounded-lg p-8 shadow animate-fade-up" style={{animationDelay: '80ms'}}>
        <h1 className="text-3xl md:text-4xl font-bold">Learn English with confidence</h1>
        <p className="mt-2 text-gray-600">Small classes, expert teachers, practical English for everyday life.</p>
        <div className="mt-4">
          <Link to="/classes" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">View Classes</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="p-6 bg-white border rounded shadow animate-fade-up" style={{animationDelay: '0ms'}}>
          <h3 className="font-semibold">Beginner Friendly</h3>
          <p className="text-sm text-gray-600 mt-1">Start from basics with friendly instructors.</p>
        </div>
        <div className="p-6 bg-white border rounded shadow animate-fade-up" style={{animationDelay: '100ms'}}>
          <h3 className="font-semibold">Flexible Schedules</h3>
          <p className="text-sm text-gray-600 mt-1">Morning, afternoon, and evening classes available.</p>
        </div>
        <div className="p-6 bg-white border rounded shadow animate-fade-up" style={{animationDelay: '200ms'}}>
          <h3 className="font-semibold">Certificate</h3>
          <p className="text-sm text-gray-600 mt-1">Receive a completion certificate for each course.</p>
        </div>
      </section>

      {/* Classes Section */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Our Classes</h2>
          <Link to="/classes" className="text-blue-600">View all classes →</Link>
        </div>

        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[{
            title: 'English for Beginners', level: 'Beginner', schedule: 'Mon & Wed 9:00 - 10:30', desc: 'Start with the basics: pronunciation, vocabulary and simple conversations.'
          },{
            title: 'Conversational English', level: 'Intermediate', schedule: 'Tue & Thu 18:00 - 19:30', desc: 'Practice speaking and listening in real-world scenarios.'
          },{
            title: 'Advanced Grammar & Writing', level: 'Advanced', schedule: 'Sat 10:00 - 13:00', desc: 'Master complex grammar and essay writing skills.'
          }].map((c, i)=> (
            <ClassCard
              key={i}
              {...c}
              className="animate-fade-up transform transition-shadow hover:shadow-lg hover:scale-[1.02]"
              style={{ animationDelay: `${i * 100}ms` }}
            />
          ))}
        </div>
      </section>

      {/* Teachers Section */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Meet Our Teachers</h2>
          <Link to="/teachers" className="text-blue-600">See all teachers →</Link>
        </div>

        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[{
            name: 'Sarah Johnson', subjects: 'Beginner, Conversation', bio: '5 years teaching experience; specializes in beginner confidence.'
          },{
            name: 'David Kim', subjects: 'Grammar, Writing', bio: 'Former exam tutor with a focus on academic writing.'
          },{
            name: 'Maria Lopez', subjects: 'Conversation, Pronunciation', bio: 'Native speaker with practical speaking methods.'
          }].map((t, i)=> (
            <TeacherCard
              key={i}
              {...t}
              className="animate-fade-up transform transition-shadow hover:shadow-lg hover:scale-[1.02]"
              style={{ animationDelay: `${i * 100}ms` }}
            />
          ))}
        </div>
      </section>

      {/* Timetable Section */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Weekly Timetable</h2>
          <Link to="/timetable" className="text-blue-600">Full timetable →</Link>
        </div>

        <div className="mt-4 overflow-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left">
                <th className="p-2 border-b">Time</th>
                <th className="p-2 border-b">Mon</th>
                <th className="p-2 border-b">Tue</th>
                <th className="p-2 border-b">Wed</th>
                <th className="p-2 border-b">Thu</th>
                <th className="p-2 border-b">Fri</th>
              </tr>
            </thead>
            <tbody>
              {[
                {time: '09:00 - 10:30', mon: 'Beginners', tue: '-', wed: 'Beginners', thu: '-', fri: '-'},
                {time: '18:00 - 19:30', mon: '-', tue: 'Conversational', wed: '-', thu: 'Conversational', fri: '-'},
                {time: '10:00 - 13:00', mon: '-', tue: '-', wed: '-', thu: '-', fri: 'Advanced (Sat)'}
              ].map((r, i)=> (
                <tr key={i} className="odd:bg-white even:bg-gray-50">
                  <td className="p-2 border-b">{r.time}</td>
                  <td className="p-2 border-b">{r.mon}</td>
                  <td className="p-2 border-b">{r.tue}</td>
                  <td className="p-2 border-b">{r.wed}</td>
                  <td className="p-2 border-b">{r.thu}</td>
                  <td className="p-2 border-b">{r.fri}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Chatbot />
    </div>
  )
}
