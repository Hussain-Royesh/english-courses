const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8001'

async function fetchJson(path, opts) {
  const res = await fetch(`${API_BASE}${path}`, opts)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`API ${path} failed: ${res.status} ${text}`)
  }
  return res.json()
}

export function getOpportunities(){
  return fetchJson('/api/opportunities')
}

export function getClasses(){
  return fetchJson('/api/classes')
}

export function getTeachers(){
  return fetchJson('/api/teachers')
}

export function postContact(payload){
  return fetchJson('/api/contact', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload)
  })
}

export default { API_BASE, getOpportunities, getClasses, getTeachers, postContact }
