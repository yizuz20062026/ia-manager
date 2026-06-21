import { NextRequest, NextResponse } from 'next/server'
import { getDB } from '@/lib/db'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const docs = db.prepare(`SELECT id, name, created_at FROM assistant_documents WHERE assistant_id = ? ORDER BY created_at DESC`).all(id)
  return NextResponse.json(docs)
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDB()
  const body = await req.json()

  if (!body.name?.trim() || !body.content?.trim()) {
    return NextResponse.json({ error: 'Nombre y contenido son obligatorios' }, { status: 400 })
  }

  const result = db.prepare(`INSERT INTO assistant_documents (assistant_id, name, content) VALUES (?, ?, ?)`).run(id, body.name.trim(), body.content.trim())
  const doc = db.prepare(`SELECT id, name, created_at FROM assistant_documents WHERE id = ?`).get(result.lastInsertRowid)
  return NextResponse.json(doc)
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { searchParams } = new URL(req.url)
  const docId = searchParams.get('docId')
  if (!docId) return NextResponse.json({ error: 'docId requerido' }, { status: 400 })
  const db = getDB()
  db.prepare(`DELETE FROM assistant_documents WHERE id = ? AND assistant_id = ?`).run(docId, id)
  return NextResponse.json({ deleted: true })
}
