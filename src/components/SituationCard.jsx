export default function SituationCard({ situation, onOpen }) {
  const isKids = situation.area === 'criancas'
  const accentText = isKids ? 'text-kids' : 'text-adults'
  const firstSinal = situation.sinais?.[0]

  return (
    <button
      onClick={() => onOpen(situation)}
      className="group flex h-full flex-col rounded-sm border border-hairline bg-card p-5 text-left transition-colors hover:border-ink-soft"
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`font-mono text-[11px] uppercase tracking-label ${accentText}`}>
          {situation.id}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-label text-ink-soft">
          {situation.faixa}
        </span>
      </div>

      <h3 className="mt-3 font-serif text-lg leading-snug text-ink group-hover:italic">
        {situation.title}
      </h3>

      {firstSinal && (
        <p className="mt-3 line-clamp-2 text-sm text-ink-soft">{firstSinal}</p>
      )}

      <span className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-label text-ink-soft">
        Ver ficha completa →
      </span>
    </button>
  )
}
