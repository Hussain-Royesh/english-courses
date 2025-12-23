import React, { useState, useRef, useEffect } from 'react'

const RULES = [
  {pattern: /hi|hello|hey/i, reply: 'Hi! I\'m your course assistant — how can I help you today?'},
  {pattern: /class|course|classes?/i, reply: 'We offer beginner to advanced classes. Which level are you interested in?'},
  {pattern: /teacher|instructor/i, reply: 'Our teachers are experienced and native-level speakers. Would you like to view profiles?'},
  {pattern: /time|schedule|when/i, reply: 'We run morning, afternoon and evening batches — tell me your preferred time.'},
  {pattern: /price|cost|fee/i, reply: 'Pricing depends on the course length. Send "pricing" and I\'ll give a quick summary.'},
  {pattern: /pricing/i, reply: 'Basic (4 weeks): $99 — Standard (8 weeks): $179 — Full (12 weeks): $249.'}
]

function botReply(message) {
  const rule = RULES.find(r => r.pattern.test(message))
  if (rule) return rule.reply
  if (/thanks|thank you/i.test(message)) return 'You\'re welcome! Anything else I can help with?'
  return "Sorry, I don't have an answer for that yet — try asking about classes, teachers, schedule or pricing." 
}

export default function Chatbot(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {from: 'bot', text: 'Hi — ask me about classes, teachers, schedule, or pricing.'}
  ])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)

  useEffect(()=>{
    if(open && inputRef.current) inputRef.current.focus()
  },[open])

  function send(msg){
    if(!msg || !msg.trim()) return
    const userMsg = msg.trim()
    setMessages(prev => [...prev, {from: 'user', text: userMsg}])
    setInput('')

    // simple simulated bot delay
    setTimeout(()=>{
      const reply = botReply(userMsg)
      setMessages(prev => [...prev, {from: 'bot', text: reply}])
    }, 500)
  }

  return (
    <div>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={()=>setOpen(v=>!v)}
          className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg"
          aria-expanded={open}
        >
          {open ? 'Close' : 'Chat'}
        </button>
      </div>

      {open && (
          <div className="fixed bottom-20 right-6 w-80 md:w-96 bg-white border rounded-lg shadow-lg z-50 flex flex-col animate-slide-up" style={{animationDelay: '60ms'}}>
          <div className="px-4 py-3 border-b flex items-center justify-between">
            <strong>Course Assistant</strong>
            <button onClick={()=>setOpen(false)} className="text-sm text-gray-500">✕</button>
          </div>

          <div className="p-3 overflow-auto" style={{maxHeight: '320px'}}>
            {messages.map((m, i)=> (
              <div key={i} className={`mb-3 flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`${m.from === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} px-3 py-2 rounded-md max-w-[75%]`}> 
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>{ if(e.key === 'Enter') send(input) }}
              className="flex-1 border rounded px-3 py-2 text-sm"
              placeholder="Type a message..."
            />
            <button onClick={()=>send(input)} className="bg-blue-600 text-white px-3 py-2 rounded">Send</button>
          </div>
        </div>
      )}
    </div>
  )
}
