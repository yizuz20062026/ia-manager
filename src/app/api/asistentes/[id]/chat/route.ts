import { NextRequest, NextResponse } from 'next/server'
import { getDB } from '@/lib/db'
import { ollamaGenerate, getDocumentsContext, getChatHistory } from '@/lib/ai'

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const { message } = await req.json()

  if (!message?.trim()) {
    return NextResponse.json({ response: 'Escribe un mensaje' })
  }

  const asistente = db.prepare(`SELECT * FROM assistants WHERE id = ?`).get(id) as any
  if (!asistente) {
    return NextResponse.json({ error: 'Asistente no encontrado' }, { status: 404 })
  }

  const docsContext = getDocumentsContext(Number(id))
  const chatHistory = getChatHistory(Number(id), 8)

  let system = asistente.system_prompt
  if (docsContext) {
    system += `\n\n--- CONOCIMIENTO PROPIO ---\n${docsContext}\n---\nUsa esta información para responder. Si no encuentras la respuesta ahí, usa tu conocimiento general.`
  }

  let prompt = message
  if (chatHistory) {
    prompt = `${chatHistory}\nuser: ${message}\nassistant:`
  }

  try {
    const response = await ollamaGenerate(asistente.model, system, prompt, asistente.temperature)

    db.prepare(`INSERT INTO assistant_chats (assistant_id, role, content) VALUES (?, 'user', ?)`).run(id, message)
    db.prepare(`INSERT INTO assistant_chats (assistant_id, role, content) VALUES (?, 'assistant', ?)`).run(id, response)

    return NextResponse.json({ response })
  } catch (e: any) {
    return NextResponse.json({
      response: null,
      error: `Ollama no disponible (${asistente.model}). Verifica que esté corriendo en el puerto configurado.`,
    })
  }
}
