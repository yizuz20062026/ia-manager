'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

interface Documento {
  id: number
  name: string
  created_at: string
}

interface Asistente {
  id: number
  name: string
  model: string
  system_prompt: string
  temperature: number
  port: number
  active: number
  documentos: Documento[]
}

export default function EditarAsistente() {
  const { id } = useParams()
  const router = useRouter()
  const [asistente, setAsistente] = useState<Asistente | null>(null)
  const [name, setName] = useState('')
  const [model, setModel] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [temperature, setTemperature] = useState(0.7)
  const [port, setPort] = useState(11434)
  const [saving, setSaving] = useState(false)

  const [docName, setDocName] = useState('')
  const [docContent, setDocContent] = useState('')
  const [savingDoc, setSavingDoc] = useState(false)

  useEffect(() => {
    fetch(`/api/asistentes/${id}`).then(r => r.json()).then(a => {
      setAsistente(a)
      setName(a.name)
      setModel(a.model)
      setSystemPrompt(a.system_prompt || '')
      setTemperature(a.temperature)
      setPort(a.port || 11434)
    })
  }, [id])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await fetch(`/api/asistentes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, model, system_prompt: systemPrompt, temperature, port }),
    })
    setSaving(false)
    router.refresh()
  }

  async function addDocument() {
    if (!docName.trim() || !docContent.trim()) return
    setSavingDoc(true)
    const res = await fetch(`/api/asistentes/${id}/documentos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: docName, content: docContent }),
    })
    if (res.ok) {
      setDocName('')
      setDocContent('')
      const updated = await fetch(`/api/asistentes/${id}`).then(r => r.json())
      setAsistente(updated)
    }
    setSavingDoc(false)
  }

  async function deleteDocument(docId: number) {
    await fetch(`/api/asistentes/${id}/documentos?docId=${docId}`, { method: 'DELETE' })
    const updated = await fetch(`/api/asistentes/${id}`).then(r => r.json())
    setAsistente(updated)
  }

  if (!asistente) return <div className="text-[var(--text2)]">Cargando...</div>

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{asistente.name}</h1>
        <div className="flex gap-2">
          <button onClick={() => router.push(`/asistentes/${id}/chat`)} className="btn btn-primary">Chat</button>
        </div>
      </div>

      <form onSubmit={handleSave} className="card space-y-4 mb-6">
        <div>
          <label className="block text-sm text-[var(--text2)] mb-1">Nombre</label>
          <input value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm text-[var(--text2)] mb-1">Modelo</label>
            <input value={model} onChange={e => setModel(e.target.value)} />
          </div>
          <div className="w-32">
            <label className="block text-sm text-[var(--text2)] mb-1">Puerto</label>
            <input type="number" value={port} onChange={e => setPort(parseInt(e.target.value) || 11434)} />
          </div>
          <div className="w-40">
            <label className="block text-sm text-[var(--text2)] mb-1">Temp: {temperature}</label>
            <input type="range" min="0" max="2" step="0.1" value={temperature} onChange={e => setTemperature(parseFloat(e.target.value))} />
          </div>
        </div>
        <div>
          <label className="block text-sm text-[var(--text2)] mb-1">System Prompt</label>
          <textarea value={systemPrompt} onChange={e => setSystemPrompt(e.target.value)} rows={5} />
        </div>
        <button type="submit" disabled={saving} className="btn btn-primary">
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </button>
      </form>

      <div className="card">
        <h2 className="font-semibold mb-3">Documentos de conocimiento</h2>
        <div className="mb-4 space-y-2">
          {asistente.documentos.map(d => (
            <div key={d.id} className="flex items-center justify-between bg-[var(--bg3)] rounded-lg px-3 py-2 text-sm">
              <span>{d.name}</span>
              <button onClick={() => deleteDocument(d.id)} className="text-[var(--red)] text-xs hover:underline">Eliminar</button>
            </div>
          ))}
          {asistente.documentos.length === 0 && (
            <div className="text-xs text-[var(--text2)]">Sin documentos. Agrega texto plano que el asistente usará como conocimiento.</div>
          )}
        </div>
        <div className="border-t border-[var(--border)] pt-4 space-y-2">
          <input value={docName} onChange={e => setDocName(e.target.value)} placeholder="Nombre del documento" />
          <textarea value={docContent} onChange={e => setDocContent(e.target.value)} placeholder="Pega aquí el contenido del documento..." rows={4} />
          <button onClick={addDocument} disabled={savingDoc} className="btn btn-secondary text-sm">
            {savingDoc ? 'Agregando...' : '+ Agregar documento'}
          </button>
        </div>
      </div>
    </div>
  )
}
