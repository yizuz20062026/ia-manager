'use client'

export default function Guia() {
  return (
    <div className="max-w-3xl space-y-8">
      <h1 className="text-2xl font-bold">Guía de uso — IA Manager</h1>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">¿Qué es esto?</h2>
        <p className="text-sm text-[var(--text2)] leading-relaxed">
          IA Manager es un panel web para gestionar múltiples asistentes de IA usando <strong>Ollama</strong> local.
          Puedes crear asistentes con personalidad, conocimientos y modelos distintos, y usarlos desde un solo lugar.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">1. Requisitos</h2>
        <div className="card text-sm space-y-2">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full bg-[var(--green)]`} />
            <span>Ollama instalado y corriendo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full bg-[var(--green)]`} />
            <span>Al menos un modelo descargado (<code>ollama pull qwen2.5:1.5b</code>)</span>
          </div>
          <div className="text-xs text-[var(--text2)] mt-2">
            El estado de Ollama se muestra en la barra lateral (indicador verde/rojo).
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">2. Crear un asistente</h2>
        <div className="card text-sm space-y-3">
          <div className="flex gap-4 items-start">
            <span className="bg-[var(--accent)]/20 text-[var(--accent)] px-2 py-0.5 rounded text-xs font-bold">1</span>
            <div>Ve a <strong>Asistentes → + Nuevo asistente</strong></div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="bg-[var(--accent)]/20 text-[var(--accent)] px-2 py-0.5 rounded text-xs font-bold">2</span>
            <div>Define: <strong>nombre</strong>, <strong>modelo</strong> (ej: qwen2.5:1.5b, llama3, mistral), y <strong>system prompt</strong> — la personalidad del asistente.</div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="bg-[var(--accent)]/20 text-[var(--accent)] px-2 py-0.5 rounded text-xs font-bold">3</span>
            <div>Ajusta la <strong>temperatura</strong> (0 = preciso, 1 = creativo, 2 = loco) y el <strong>puerto</strong> de Ollama.</div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">3. Agregar conocimiento (RAG)</h2>
        <div className="card text-sm space-y-2">
          <p>Cada asistente puede tener <strong>documentos de texto</strong> que se inyectan como contexto en cada conversación:</p>
          <ul className="list-disc list-inside text-[var(--text2)] space-y-1">
            <li>En la página de edición del asistente, baja a <strong>Documentos de conocimiento</strong></li>
            <li>Pon un nombre descriptivo y pega el contenido (texto plano)</li>
            <li>El asistente usará esa info automáticamente al responder</li>
          </ul>
          <div className="bg-[var(--bg3)] rounded-lg p-3 text-xs mt-2">
            <strong>Ejemplo:</strong> Para un asistente de Briana, puedes agregar documentos con tablas de multiplicar,
            reglas gramaticales, o preguntas de ciencia para niños.
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">4. Activar / Inactivar</h2>
        <p className="text-sm text-[var(--text2)] leading-relaxed">
          Cada asistente tiene un toggle (switch) para activarlo. <strong>Solo un asistente puede estar activo a la vez</strong>.
          El activo aparece en el Dashboard como "Activo ahora". El toggle te permite cambiar rápidamente entre
          asistentes según lo que necesites en cada momento.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">5. Puertos y modelos</h2>
        <div className="card text-sm space-y-2">
          <p><strong>Puerto:</strong> Cada asistente tiene un campo "puerto" que por defecto apunta a 11434 (Ollama).
          Puedes cambiar el puerto si tienes múltiples instancias de Ollama en diferentes puertos.</p>
          <p><strong>Modelo:</strong> Cada asistente usa el modelo que le asignes. Asegúrate de tenerlo descargado:</p>
          <pre className="bg-[var(--bg)] rounded-lg p-3 text-xs mt-1">ollama pull qwen2.5:1.5b   # Modelo pequeño, rápido
ollama pull llama3.2:3b      # Balance calidad/velocidad
ollama pull mistral:7b       # Más potente (requiere +8GB VRAM)</pre>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">6. Consejos para system prompts</h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="card">
            <div className="text-xs text-[var(--text2)] mb-1">Asistente infantil</div>
            <pre className="bg-[var(--bg)] rounded p-2 text-xs leading-relaxed">Eres una tutora amable para una niña de 7-10 años. Usa lenguaje simple, ejemplos divertidos y emojis. Enseñas matemáticas, lectura y ciencias.</pre>
          </div>
          <div className="card">
            <div className="text-xs text-[var(--text2)] mb-1">Asistente de trabajo</div>
            <pre className="bg-[var(--bg)] rounded p-2 text-xs leading-relaxed">Eres un analista profesional de datos para una modelo de webcam. Ayudas con estrategias de crecimiento, análisis de donantes y métricas de rendimiento.</pre>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-[var(--accent)] mb-2">7. Arquitectura técnica</h2>
        <div className="card text-sm">
          <pre className="text-xs leading-relaxed text-[var(--text2)]">
{`IA Manager (Next.js :3444)
  │
  ├── Asistente A → Ollama :11434 → qwen2.5:1.5b + docs A
  ├── Asistente B → Ollama :11434 → llama3.2 + docs B
  └── Asistente C → Ollama :11435 → mistral + docs C

Cada asistente inyecta sus documentos (RAG)
en cada llamada. El puerto puede variar por
asistente si tienes múltiples instancias Ollama.`}
          </pre>
        </div>
      </section>
    </div>
  )
}
