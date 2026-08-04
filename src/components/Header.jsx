import { BookMarked } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-white/15">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:py-8">
        <div className="flex items-center gap-4">
          <BookMarked className="h-9 w-9 shrink-0 text-white sm:h-10 sm:w-10" strokeWidth={1.5} />
          <div>
            <h1 className="font-serif text-4xl italic leading-tight text-white sm:text-5xl">
              Guia de Bolso
            </h1>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-label text-white/70">
              Catálogo de situações do dia a dia para pais ou responsáveis
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
