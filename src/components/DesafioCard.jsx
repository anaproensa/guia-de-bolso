import { Check, Trophy } from 'lucide-react'

export default function DesafioCard({ desafio, isFeito, onToggle, compact = false }) {
  return (
    <div className={`rounded-sm border border-hairline bg-card ${compact ? 'p-5' : 'p-6 sm:p-8'}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-label text-adults">
          <Trophy className="h-3.5 w-3.5" strokeWidth={1.5} />
          Desafio da semana
        </span>
        {desafio.semana && (
          <span className="font-mono text-[10px] uppercase tracking-label text-ink-soft">
            Semana {desafio.semana}
          </span>
        )}
      </div>

      <h3 className={`mt-3 font-serif italic leading-snug text-ink ${compact ? 'text-xl' : 'text-2xl sm:text-3xl'}`}>
        {desafio.titulo}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{desafio.descricao}</p>

      <button
        onClick={() => onToggle(desafio.id)}
        className={`mt-4 flex items-center gap-2 rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-label transition-colors ${
          isFeito
            ? 'border-adults bg-adults-soft text-adults'
            : 'border-hairline text-ink-soft hover:border-ink-soft hover:text-ink'
        }`}
      >
        <Check className="h-4 w-4" strokeWidth={1.5} />
        {isFeito ? 'Feito essa semana' : 'Marcar como feito'}
      </button>
    </div>
  )
}
