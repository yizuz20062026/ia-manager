'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Sidebar() {
  const path = usePathname()
  const [ollamaOk, setOllamaOk] = useState<boolean | null>(null)

  useEffect(() => {
    fetch('/api/ollama/status').then(r => r.json()).then(d => setOllamaOk(d.running)).catch(() => setOllamaOk(false))
  }, [])

  const links = [
    { href: '/', label: 'Dashboard', icon: '◈' },
    { href: '/asistentes', label: 'Asistentes', icon: '✦' },
    { href: '/guia', label: 'Guía de uso', icon: '?' },
  ]

  return (
    <aside className="w-56 bg-[var(--bg2)] border-r border-[var(--border)] flex flex-col p-4 shrink-0">
      <div className="text-lg font-bold mb-6 flex items-center gap-2">
        <span className="text-[var(--accent)]">◇</span> IA Manager
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {links.map(l => {
          const active = path === l.href || (l.href !== '/' && path?.startsWith(l.href))
          return (
            <Link key={l.href} href={l.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
                ${active ? 'bg-[var(--accent)]/15 text-[var(--accent)] font-medium' : 'text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--bg3)]'}`}>
              <span>{l.icon}</span> {l.label}
            </Link>
          )
        })}
      </nav>

      <div className="flex items-center gap-2 text-xs pt-4 border-t border-[var(--border)]">
        <div className={`w-2 h-2 rounded-full ${ollamaOk === null ? 'bg-yellow-400' : ollamaOk ? 'bg-[var(--green)]' : 'bg-[var(--red)]'}`} />
        <span className="text-[var(--text2)]">
          {ollamaOk === null ? 'Verificando...' : ollamaOk ? 'Ollama activo' : 'Ollama detenido'}
        </span>
      </div>
    </aside>
  )
}
