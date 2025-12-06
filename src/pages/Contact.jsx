import React, {useState} from 'react'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState(null)

  function handleChange(e){
    setForm(f=>({...f, [e.target.name]: e.target.value}))
  }

  function handleSubmit(e){
    e.preventDefault()
    // simple client-side validation
    if(!form.name.trim() || !form.email.trim() || !form.message.trim()){
      setStatus({type:'error', message:'Please fill all fields.'})
      return
    }
    // simulate success
    setStatus({type:'success', message:'Thanks! Your message was sent (client-side demo).'})
    setForm({name:'', email:'', message:''})
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
      {status && (
        <div className={`p-3 mb-4 rounded ${status.type==='success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {status.message}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 border rounded shadow">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} rows={5} className="mt-1 block w-full border rounded px-3 py-2" />
        </div>
        <div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Send Message</button>
        </div>
      </form>
    </div>
  )
}
