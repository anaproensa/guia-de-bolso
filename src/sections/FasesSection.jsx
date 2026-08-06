import { useEffect, useState } from 'react'
import { ArrowLeft, Eye, ListChecks } from 'lucide-react'
import { FASES } from '../data/fases'

function ListaFases({ onOpenFase }) {
  return (
    <>
      <div>
        <h2 className="font-serif text-2xl italic text-white sm:text-3xl">Fases</h2>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-label text-white/70">
          Conteúdo por faixa etária, do bebê à pré-adolescência
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {FASES.map((fase) => (
          <button
            key={fase.id}
            onClick={() => onOpenFase(fase)}
            className="flex flex-col items-center justify-center gap-1 rounded-sm border border-hairline bg-card px-4 py-8 text-center transition-colors hover:border-ink-soft"
          >
            <span className="font-serif text-2xl italic text-ink">{fase.faixa}</span>
            <span className="font-mono text-[10px] uppercase tracking-label text-ink-soft">
              Ver conteúdo →
            </span>
          </button>
        ))}
      </div>
    </>
  )
}

function DetalheFase({ fase, onBack }) {
  return (
    <>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Fases
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-label text-kids">Fase</span>
        <h2 className="mt-2 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
          {fase.faixa}
        </h2>

        <section className="mt-8">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
            <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
              O que esperar nessa fase
            </h3>
          </div>
          <div className="mt-3 space-y-3 border-t border-hairline pt-3">
            {fase.oQueEsperar.split('\n\n').map((paragrafo, i) => (
              <p key={i} className="text-sm leading-relaxed text-ink">
                {paragrafo}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <div className="flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
            <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
              Dicas gerais
            </h3>
          </div>
          <ul className="mt-3 space-y-2 border-t border-hairline pt-3">
            {fase.dicas.map((dica, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-kids" />
                {dica}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

export default function FasesSection({ faseAlvo, onConsumeFaseAlvo }) {
  const [fase, setFase] = useState(faseAlvo || null)

  useEffect(() => {
    if (faseAlvo) {
      setFase(faseAlvo)
      onConsumeFaseAlvo?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [faseAlvo])

  if (fase) {
    return <DetalheFase fase={fase} onBack={() => setFase(null)} />
  }

  return <ListaFases onOpenFase={setFase} />
}
