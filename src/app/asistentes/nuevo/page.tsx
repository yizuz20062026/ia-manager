'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NuevoAsistente() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [model, setModel] = useState('qwen2.5:1.5b')
  const [systemPrompt, setSystemPrompt] = useState('')
  const [temperature, setTemperature] = useState(0.7)
  const [port, setPort] = useState(11434)
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setSaving(true)
    const res = await fetch('/api/asistentes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, model, system_prompt: systemPrompt, temperature, port }),
    })
    if (res.ok) {
      const data = await res.json()
      router.push(`/asistentes/${data.id}`)
    }
    setSaving(false)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Nuevo asistente</h1>
      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="block text-sm text-[var(--text2)] mb-1">Nombre *</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Ej: Briana Tutor" required />
        </div>
        <div>
          <label className="block text-sm text-[var(--text2)] mb-1">Modelo Ollama</label>
          <input value={model} onChange={e => setModel(e.target.value)} placeholder="qwen2.5:1.5b" />
          <div className="text-xs text-[var(--text2)] mt-1">Modelo disponible en tu Ollama local</div>
        </div>
        <div>
          <label className="block text-sm text-[var(--text2)] mb-1">System Prompt</label>
          <textarea value={systemPrompt} onChange={e => setSystemPrompt(e.target.value)}
            placeholder="Ej: Eres una tutora amable para niña de 7-10 años..." rows={4} />
        </div>
        <div className="flex gap-6">
          <div className="flex-1">
            <label className="block text-sm text-[var(--text2)] mb-1">Temperatura: {temperature}</label>
            <input type="range" min="0" max="2" step="0.1" value={temperature} onChange={e => setTemperature(parseFloat(e.target.value))} />
            <div className="flex justify-between text-xs text-[var(--text2)]">
              <span>Preciso</span>
              <span>Creativo</span>
            </div>
          </div>
          <div className="w-32">
            <label className="block text-sm text-[var(--text2)] mb-1">Puerto</label>
            <input type="number" value={port} onChange={e => setPort(parseInt(e.target.value) || 11434)} />
            <div className="text-xs text-[var(--text2)] mt-1">Puerto Ollama</div>
          </div>
        </div>
        <button type="submit" disabled={saving} className="btn btn-primary w-full mt-2">
          {saving ? 'Guardando...' : 'Crear asistente'}
        </button>
      </form>
    </div>
  )
}
