import { BookMarked, UserRound } from 'lucide-react'

export default function Header({ onOpenFilhos }) {
  return (
    <header className="border-b border-white/15">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-6 sm:px-6 md:py-8">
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

        <button
          onClick={onOpenFilhos}
          aria-label="Meus filhos"
          title="Meus filhos"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white hover:border-white hover:bg-white/10"
        >
          <UserRound className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  )
}
