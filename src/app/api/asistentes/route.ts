import { NextRequest, NextResponse } from 'next/server'
import { getDB } from '@/lib/db'

export async function GET() {
  const db = getDB()
  const asistentes = db.prepare(`
    SELECT a.*, COUNT(d.id) as doc_count
    FROM assistants a
    LEFT JOIN assistant_documents d ON d.assistant_id = a.id
    GROUP BY a.id
    ORDER BY a.created_at DESC
  `).all()
  return NextResponse.json(asistentes)
}

export async function POST(req: NextRequest) {
  const db = getDB()
  const body = await req.json()

  if (!body.name?.trim()) {
    return NextResponse.json({ error: 'El nombre es obligatorio' }, { status: 400 })
  }

  const result = db.prepare(`
    INSERT INTO assistants (name, model, system_prompt, temperature, port)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    body.name.trim(),
    body.model || 'qwen2.5:1.5b',
    body.system_prompt || '',
    body.temperature ?? 0.7,
    body.port || 11434
  )

  const asistente = db.prepare(`SELECT * FROM assistants WHERE id = ?`).get(result.lastInsertRowid)
  return NextResponse.json(asistente)
}
