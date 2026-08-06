import { ArrowLeft, Eye, ListChecks, Sparkles, TriangleAlert } from 'lucide-react'
import RegistrarOcorrencia from './RegistrarOcorrencia'

export default function SituationDetail({ situation, onBack, onOpenFilhos }) {
  const isKids = situation.area === 'criancas'
  const accentText = isKids ? 'text-kids' : 'text-adults'
  const accentBorder = isKids ? 'border-kids' : 'border-adults'
  const accentBg = isKids ? 'bg-kids-soft' : 'bg-adults-soft'

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Voltar
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <div className="flex items-center justify-between gap-3">
          <span className={`font-mono text-xs uppercase tracking-label ${accentText}`}>
            {situation.id}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-label text-ink-soft">
            {situation.faixa}
          </span>
        </div>

        <h2 className="mt-2 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
          {situation.title}
        </h2>

        <section className="mt-8">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
            <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
              Como identificar
            </h3>
          </div>
          <ul className="mt-3 space-y-2 border-t border-hairline pt-3">
            {situation.sinais.map((sinal, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span className={`mt-1 h-1 w-1 shrink-0 rounded-full ${isKids ? 'bg-kids' : 'bg-adults'}`} />
                {sinal}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <div className="flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
            <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
              O que fazer agora
            </h3>
          </div>
          <ol className="mt-3 space-y-3 border-t border-hairline pt-3">
            {situation.oQueFazer.map((passo, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${accentBg} ${accentText}`}
                >
                  {i + 1}
                </span>
                {passo}
              </li>
            ))}
          </ol>
        </section>

        <section className={`mt-8 rounded-sm border ${accentBorder} ${accentBg} p-5`}>
          <div className="flex items-center gap-2">
            <Sparkles className={`h-4 w-4 ${accentText}`} strokeWidth={1.5} />
            <h3 className={`font-mono text-xs uppercase tracking-label ${accentText}`}>
              Atividade sugerida
            </h3>
          </div>
          <h4 className="mt-3 font-serif text-xl italic text-ink">
            {situation.atividade.titulo}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {situation.atividade.descricao}
          </p>
        </section>

        {isKids && (
          <section className="mt-8 border-t border-hairline pt-6">
            <RegistrarOcorrencia situation={situation} onOpenFilhos={onOpenFilhos} />
          </section>
        )}

        {situation.quandoBuscarAjuda && (
          <section className="mt-8 border-t border-hairline pt-6">
            <div className="flex items-center gap-2">
              <TriangleAlert className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
              <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
                Quando buscar ajuda profissional
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {situation.quandoBuscarAjuda}
            </p>
          </section>
        )}
      </div>
    </div>
  )
}
