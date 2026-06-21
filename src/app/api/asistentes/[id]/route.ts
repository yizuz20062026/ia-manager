import { NextRequest, NextResponse } from 'next/server'
import { getDB } from '@/lib/db'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const asistente = db.prepare(`SELECT * FROM assistants WHERE id = ?`).get(id)
  if (!asistente) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  const documentos = db.prepare(`SELECT id, name, created_at FROM assistant_documents WHERE assistant_id = ?`).all(id)
  return NextResponse.json({ ...asistente as any, documentos })
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const body = await req.json()

  const asistente = db.prepare(`SELECT * FROM assistants WHERE id = ?`).get(id)
  if (!asistente) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  const updates: string[] = []
  const values: any[] = []

  if (body.name !== undefined) { updates.push('name = ?'); values.push(body.name.trim()) }
  if (body.model !== undefined) { updates.push('model = ?'); values.push(body.model) }
  if (body.system_prompt !== undefined) { updates.push('system_prompt = ?'); values.push(body.system_prompt) }
  if (body.temperature !== undefined) { updates.push('temperature = ?'); values.push(body.temperature) }
  if (body.port !== undefined) { updates.push('port = ?'); values.push(body.port) }
  if (body.active !== undefined) {
    if (body.active === 1) {
      db.prepare(`UPDATE assistants SET active = 0`).run()
    }
    updates.push('active = ?')
    values.push(body.active ? 1 : 0)
  }
  updates.push("updated_at = datetime('now')")
  values.push(id)

  db.prepare(`UPDATE assistants SET ${updates.join(', ')} WHERE id = ?`).run(...values)
  const updated = db.prepare(`SELECT * FROM assistants WHERE id = ?`).get(id)
  return NextResponse.json(updated)
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  db.prepare(`DELETE FROM assistants WHERE id = ?`).run(id)
  return NextResponse.json({ deleted: true })
}
