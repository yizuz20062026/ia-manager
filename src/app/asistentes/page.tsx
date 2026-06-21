'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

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

export default function AsistentesList() {
  const [asistentes, setAsistentes] = useState<Asistente[]>([])
  const router = useRouter()

  useEffect(() => { fetch('/api/asistentes').then(r => r.json()).then(setAsistentes) }, [])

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

  async function deleteAsistente(id: number) {
    if (!confirm('¿Eliminar este asistente?')) return
    const res = await fetch(`/api/asistentes/${id}`, { method: 'DELETE' })
    if (res.ok) setAsistentes(prev => prev.filter(a => a.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Asistentes</h1>
        <Link href="/asistentes/nuevo" className="btn btn-primary">+ Nuevo asistente</Link>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {asistentes.map(a => (
          <div key={a.id} className="card">
            <div className="flex items-center justify-between mb-3">
              <Link href={`/asistentes/${a.id}`} className="text-lg font-medium hover:text-[var(--accent)]">{a.name}</Link>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-1 rounded-full ${a.active ? 'bg-[var(--green)]/20 text-[var(--green)]' : 'bg-[var(--bg3)] text-[var(--text2)]'}`}>
                  {a.active ? 'Activo' : 'Inactivo'}
                </span>
                <div className={`toggle ${a.active ? 'active' : ''}`} onClick={() => toggleActive(a)} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs text-[var(--text2)] mb-3">
              <div>Modelo: <span className="text-[var(--text)]">{a.model}</span></div>
              <div>Temp: <span className="text-[var(--text)]">{a.temperature}</span></div>
              <div>Puerto: <span className="text-[var(--text)]">:{a.port || 11434}</span></div>
              <div>Docs: <span className="text-[var(--text)]">{a.doc_count}</span></div>
            </div>
            <div className="flex gap-2">
              <Link href={`/asistentes/${a.id}/chat`} className="btn btn-primary text-xs px-3 py-1.5">Chat</Link>
              <Link href={`/asistentes/${a.id}`} className="btn btn-secondary text-xs px-3 py-1.5">Editar</Link>
              <button onClick={() => deleteAsistente(a.id)} className="btn btn-danger text-xs px-3 py-1.5">Eliminar</button>
            </div>
          </div>
        ))}
        {asistentes.length === 0 && (
          <div className="col-span-2 text-center py-16 text-[var(--text2)]">
            No hay asistentes. Crea uno para empezar.
          </div>
        )}
      </div>
    </div>
  )
}
