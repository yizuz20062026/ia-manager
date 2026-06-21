'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Asistente {
  id: number
  name: string
  model: string
  active: number
  doc_count: number
  temperature: number
  port: number
  created_at: string
}

export default function Dashboard() {
  const [asistentes, setAsistentes] = useState<Asistente[]>([])
  const [ollamaModels, setOllamaModels] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/asistentes').then(r => r.json()).then(setAsistentes)
    fetch('/api/ollama/status').then(r => r.json()).then(d => setOllamaModels(d.models || [])).catch(() => {})
  }, [])

  async function toggleActive(a: Asistente) {
    const res = await fetch(`/api/asistentes/${a.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: a.active ? 0 : 1 }),
    })
    if (res.ok) {
      const updated = await res.json()
      setAsistentes(prev => prev.map(x => x.id === updated.id ? updated : x))
    }
  }

  const active = asistentes.find(a => a.active)
  const total = asistentes.length

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card">
          <div className="text-[var(--text2)] text-sm">Asistentes</div>
          <div className="text-3xl font-bold mt-1">{total}</div>
        </div>
        <div className="card">
          <div className="text-[var(--text2)] text-sm">Activo ahora</div>
          <div className="text-3xl font-bold mt-1">
            {active ? (
              <span className="text-[var(--green)]">{active.name}</span>
            ) : (
              <span className="text-[var(--text2)]">—</span>
            )}
          </div>
        </div>
        <div className="card">
          <div className="text-[var(--text2)] text-sm">Modelos en Ollama</div>
          <div className="text-3xl font-bold mt-1">{ollamaModels.length}</div>
        </div>
      </div>

      <h2 className="text-lg font-semibold mb-3">Tus asistentes</h2>
      <div className="grid grid-cols-2 gap-4">
        {asistentes.map(a => (
          <div key={a.id} className="card flex items-center justify-between">
            <div>
              <Link href={`/asistentes/${a.id}`} className="font-medium hover:text-[var(--accent)]">{a.name}</Link>
              <div className="text-xs text-[var(--text2)] mt-1">{a.model} · {a.doc_count} docs · {a.port ? `:${a.port}` : ':11434'}</div>
            </div>
            <div className="flex items-center gap-3">
              <Link href={`/asistentes/${a.id}/chat`} className="btn btn-primary text-xs px-3 py-1.5">Chat</Link>
              <div className={`toggle ${a.active ? 'active' : ''}`} onClick={() => toggleActive(a)} />
            </div>
          </div>
        ))}
        {asistentes.length === 0 && (
          <div className="col-span-2 text-center py-10 text-[var(--text2)]">
            No hay asistentes aún. <Link href="/asistentes/nuevo" className="text-[var(--accent)]">Crea el primero</Link>
          </div>
        )}
      </div>
    </div>
  )
}
