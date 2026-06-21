import { NextResponse } from 'next/server'

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://192.168.1.6:11434'

export async function GET() {
  try {
    const res = await fetch(`${OLLAMA_HOST}/api/tags`)
    if (!res.ok) return NextResponse.json({ running: false })
    const data = await res.json()
    const models = (data.models || []).map((m: any) => m.name)
    return NextResponse.json({ running: true, models })
  } catch {
    return NextResponse.json({ running: false, models: [] })
  }
}
