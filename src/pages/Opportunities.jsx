import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'

export default function Opportunities(){
  const [openIndex, setOpenIndex] = useState(-1)
  const { data: opportunities, loading, error } = useFetch('/api/opportunities')
  // fallback if API returns nothing
  const fallback = [{title: 'Teaching Assistant (Part-time)', location: 'Remote / On-site', desc: 'Support lead teachers in classes, prepare materials, and give feedback to students.'}, {title: 'Course Content Writer', location: 'Remote', desc: 'Create lesson plans, exercises and quizzes for our curriculum.'}]
  const list = (opportunities && opportunities.length) ? opportunities : fallback

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Opportunities</h1>
        <p className="text-gray-600 mt-2">Explore ways to collaborate, teach, or join our team.</p>
      </header>

      <section>
        <div className="grid md:grid-cols-2 gap-4">
          {loading ? (
            // while loading, show skeleton placeholders
            Array.from({ length: 2 }).map((_, i) => (
              <div key={`skeleton-${i}`} className="p-4 border rounded bg-white animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="h-4 rounded w-1/2 mb-2 shimmer" />
                <div className="h-3 rounded w-1/3 mb-2 shimmer" />
                <div className="h-3 rounded w-full shimmer" />
              </div>
            ))
          ) : error ? (
            <div className="p-4 text-red-600">Error loading opportunities: {String(error)}</div>
          ) : (
            list.map((o, i) => {
              const open = openIndex === i
              return (
                <div
                  key={i}
                  role="button"
                  tabIndex={0}
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpenIndex(open ? -1 : i) }}
                  className={`p-4 border rounded bg-white transform transition-shadow hover:shadow-lg hover:scale-[1.02] animate-fade-up cursor-pointer outline-none ${open ? 'ring-2 ring-blue-100' : ''}`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-lg font-semibold">{o.title}</h3>
                    <div className="text-sm text-gray-500">{o.location}</div>
                  </div>

                  <p className="mt-2 text-gray-700">{o.desc}</p>

                  {/* Inline expandable details */}
                  {open && (
                    <div className="mt-3 p-3 border-t bg-gray-50 rounded-sm animate-fade-up">
                      <h4 className="font-semibold">Role details</h4>
                      <p className="text-gray-700 mt-2">This role includes collaboration with the teaching team, preparing lesson materials, attending weekly coordination meetings, and supporting students. Exact duties depend on the position.</p>
                      <ul className="mt-2 list-disc list-inside text-gray-700">
                        <li>Hours: flexible / part-time</li>
                        <li>Location: remote or on-site depending on role</li>
                        <li>Start date: rolling — apply anytime</li>
                      </ul>
                      <div className="mt-3">
                        <Link to="/contact" className="inline-block bg-blue-600 text-white px-3 py-1 rounded">Apply / Enquire</Link>
                      </div>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </section>

      <section className="mt-6 p-4 border rounded bg-gray-50">
        <h3 className="font-semibold">Have a different idea?</h3>
        <p className="text-gray-700 mt-2">If you have another way to collaborate — partnerships, sponsorships, or workshops — reach out and we'll discuss possibilities.</p>
        <div className="mt-3">
          <Link to="/contact" className="text-blue-600">Contact us →</Link>
        </div>
      </section>
    </div>
  )
}
