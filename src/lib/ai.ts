import { getDB } from './db'

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://192.168.1.6:11434'

export async function ollamaGenerate(model: string, system: string, prompt: string, temperature: number): Promise<string> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 60000)
  try {
    const res = await fetch(`${OLLAMA_HOST}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, system, prompt, stream: false, options: { temperature } }),
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Ollama error: ${res.status}`)
    const data = await res.json()
    return data.response || ''
  } finally {
    clearTimeout(timeout)
  }
}

export function getDocumentsContext(assistantId: number): string {
  const db = getDB()
  const docs = db.prepare(`SELECT content FROM assistant_documents WHERE assistant_id = ?`).all(assistantId) as { content: string }[]
  if (docs.length === 0) return ''
  return docs.map((d, i) => `[Documento ${i + 1}]:\n${d.content}`).join('\n\n')
}

export function getChatHistory(assistantId: number, limit = 10): string {
  const db = getDB()
  const msgs = db.prepare(`SELECT role, content FROM assistant_chats WHERE assistant_id = ? ORDER BY created_at DESC LIMIT ?`).all(assistantId, limit) as { role: string; content: string }[]
  return msgs.reverse().map(m => `${m.role}: ${m.content}`).join('\n')
}
