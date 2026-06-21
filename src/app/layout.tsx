import './globals.css'
import Sidebar from '@/components/Sidebar'

export const metadata = {
  title: 'IA Manager',
  description: 'Gestor de asistentes de IA con Ollama',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </body>
    </html>
  )
}
