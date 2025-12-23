import React from 'react'
import { NavLink } from 'react-router-dom'

const Link = ({to, children}) => (
  <NavLink
    to={to}
    className={({isActive}) => `px-3 py-2 rounded-md hover:bg-gray-100 ${isActive? 'text-blue-600 font-semibold':'text-gray-700'}`}
  >
    {children}
  </NavLink>
)

export default function Nav(){
  return (
    <header className="bg-white shadow animate-slide-down">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-blue-600">English Courses</div>
        <nav className="space-x-2 hidden md:flex">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/classes">Classes</Link>
          <Link to="/teachers">Teachers</Link>
          <Link to="/opportunities">Opportunities</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="md:hidden">{/* simple mobile nav placeholder */}
          <details className="relative">
            <summary className="cursor-pointer px-2 py-1 border rounded">Menu</summary>
            <div className="absolute right-0 mt-2 bg-white border rounded shadow p-2">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/classes">Classes</Link>
              <Link to="/teachers">Teachers</Link>
              <Link to="/opportunities">Opportunities</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
