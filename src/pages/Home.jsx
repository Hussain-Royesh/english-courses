import React from 'react'
import { Link } from 'react-router-dom'
import Chatbot from '../components/Chatbot'

export default function Home(){
  return (
    <div className="space-y-8">
      <section className="bg-gradient-to-r from-blue-50 to-white rounded-lg p-8 shadow">
        <h1 className="text-3xl md:text-4xl font-bold">Learn English with confidence</h1>
        <p className="mt-2 text-gray-600">Small classes, expert teachers, practical English for everyday life.</p>
        <div className="mt-4">
          <Link to="/classes" className="inline-block bg-blue-600 text-white px-4 py-2 rounded">View Classes</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="p-6 bg-white border rounded shadow">
          <h3 className="font-semibold">Beginner Friendly</h3>
          <p className="text-sm text-gray-600 mt-1">Start from basics with friendly instructors.</p>
        </div>
        <div className="p-6 bg-white border rounded shadow">
          <h3 className="font-semibold">Flexible Schedules</h3>
          <p className="text-sm text-gray-600 mt-1">Morning, afternoon, and evening classes available.</p>
        </div>
        <div className="p-6 bg-white border rounded shadow">
          <h3 className="font-semibold">Certificate</h3>
          <p className="text-sm text-gray-600 mt-1">Receive a completion certificate for each course.</p>
        </div>
      </section>
      <Chatbot />
    </div>
  )
}
