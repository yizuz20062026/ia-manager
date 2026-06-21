'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams } from 'next/navigation'

interface Mensaje {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatPage() {
  const { id } = useParams()
  const [asistente, setAsistente] = useState<{ name: string; model: string } | null>(null)
  const [msgs, setMsgs] = useState<Mensaje[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch(`/api/asistentes/${id}`).then(r => r.json()).then(a => {
      setAsistente(a)
      const welcome = `Hola, soy **${a.name}**. ¿En qué puedo ayudarte?`
      setMsgs([{ role: 'assistant', content: welcome }])
    })
  }, [id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs])

  async function sendMessage() {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMsgs(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch(`/api/asistentes/${id}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      })
      const data = await res.json()
      if (data.response) {
        setMsgs(prev => [...prev, { role: 'assistant', content: data.response }])
      } else {
        setMsgs(prev => [...prev, { role: 'assistant', content: `⚠️ ${data.error || 'Error de conexión'}` }])
      }
    } catch {
      setMsgs(prev => [...prev, { role: 'assistant', content: '⚠️ Error al conectar con el servidor' }])
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3rem)] max-w-3xl mx-auto">
      <div className="mb-4">
        <h1 className="text-xl font-bold">{asistente?.name || 'Chat'}</h1>
        <div className="text-xs text-[var(--text2)]">Modelo: {asistente?.model}</div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap
              ${m.role === 'user'
                ? 'bg-[var(--accent)]/20 text-[var(--text)] rounded-br-sm'
                : 'bg-[var(--bg3)] text-[var(--text)] rounded-bl-sm'}`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[var(--bg3)] rounded-xl rounded-bl-sm px-4 py-2.5 text-sm text-[var(--text2)]">
              Pensando...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
          placeholder="Escribe tu mensaje..."
          className="flex-1 min-h-[44px] max-h-[120px]"
          rows={1}
        />
        <button onClick={sendMessage} disabled={loading || !input.trim()}
          className="btn btn-primary self-end px-4 h-[44px]">
          Enviar
        </button>
      </div>
    </div>
  )
}
