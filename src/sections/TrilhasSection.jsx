import { useState } from 'react'
import { ArrowLeft, Check, Circle, CircleCheck, Sparkles } from 'lucide-react'
import { TRILHAS } from '../data/trilhas'
import { useTrilhaProgress } from '../hooks/useTrilhaProgress'

function ListaTrilhas({ onOpenTrilha }) {
  const { contarConcluidos } = useTrilhaProgress()

  return (
    <>
      <div>
        <h2 className="font-serif text-2xl italic text-white sm:text-3xl">Trilhas</h2>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-label text-white/70">
          Cursos curtos, um dia de cada vez
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {TRILHAS.map((trilha) => {
          const total = trilha.dias.length
          const concluidos = contarConcluidos(trilha.id)
          const percent = total ? Math.round((concluidos / total) * 100) : 0
          return (
            <button
              key={trilha.id}
              onClick={() => onOpenTrilha(trilha)}
              className="flex flex-col rounded-sm border border-hairline bg-card p-5 text-left transition-colors hover:border-ink-soft"
            >
              <span className="font-mono text-[11px] uppercase tracking-label text-adults">
                {total} dias
              </span>
              <h3 className="mt-2 font-serif text-lg leading-snug text-ink">{trilha.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{trilha.descricao}</p>

              <div className="mt-4">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-hairline">
                  <div
                    className="h-full rounded-full bg-adults transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-label text-ink-soft">
                  {concluidos > 0 ? `${concluidos} de ${total} dias concluídos` : 'Ainda não começou'}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </>
  )
}

function DetalheTrilha({ trilha, onBack, onOpenDia }) {
  const { isDiaConcluido } = useTrilhaProgress()

  return (
    <>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Trilhas
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-label text-adults">
          {trilha.dias.length} dias
        </span>
        <h2 className="mt-2 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
          {trilha.titulo}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{trilha.descricao}</p>

        <ul className="mt-8 space-y-2 border-t border-hairline pt-6">
          {trilha.dias.map((dia) => {
            const feito = isDiaConcluido(trilha.id, dia.numero)
            return (
              <li key={dia.numero}>
                <button
                  onClick={() => onOpenDia(dia)}
                  className="flex w-full items-center gap-3 rounded-sm border border-hairline px-4 py-3 text-left transition-colors hover:border-ink-soft"
                >
                  {feito ? (
                    <CircleCheck className="h-5 w-5 shrink-0 text-adults" strokeWidth={1.5} />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-ink-soft" strokeWidth={1.5} />
                  )}
                  <span className="font-mono text-[11px] uppercase tracking-label text-ink-soft">
                    Dia {dia.numero}
                  </span>
                  <span className="font-serif text-base text-ink">{dia.titulo}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}

function DetalheDia({ trilha, dia, onBack }) {
  const { isDiaConcluido, toggleDia } = useTrilhaProgress()
  const feito = isDiaConcluido(trilha.id, dia.numero)

  return (
    <>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        {trilha.titulo}
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-label text-adults">
          Dia {dia.numero} de {trilha.dias.length}
        </span>
        <h2 className="mt-2 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
          {dia.titulo}
        </h2>

        <div className="mt-6 space-y-4 border-t border-hairline pt-6">
          {dia.licao.split('\n\n').map((paragrafo, i) => (
            <p key={i} className="text-sm leading-relaxed text-ink">
              {paragrafo}
            </p>
          ))}
        </div>

        {dia.atividade && (
          <section className="mt-8 rounded-sm border border-adults bg-adults-soft p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-adults" strokeWidth={1.5} />
              <h3 className="font-mono text-xs uppercase tracking-label text-adults">
                Atividade do dia
              </h3>
            </div>
            <h4 className="mt-3 font-serif text-xl italic text-ink">{dia.atividade.titulo}</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink">{dia.atividade.descricao}</p>
          </section>
        )}

        <button
          onClick={() => toggleDia(trilha.id, dia.numero)}
          className={`mt-8 flex items-center gap-2 rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-label transition-colors ${
            feito
              ? 'border-adults bg-adults-soft text-adults'
              : 'border-hairline text-ink-soft hover:border-ink-soft hover:text-ink'
          }`}
        >
          <Check className="h-4 w-4" strokeWidth={1.5} />
          {feito ? 'Dia concluído' : 'Marcar como concluído'}
        </button>
      </div>
    </>
  )
}

export default function TrilhasSection() {
  const [trilha, setTrilha] = useState(null)
  const [dia, setDia] = useState(null)

  if (trilha && dia) {
    return <DetalheDia trilha={trilha} dia={dia} onBack={() => setDia(null)} />
  }

  if (trilha) {
    return (
      <DetalheTrilha
        trilha={trilha}
        onBack={() => setTrilha(null)}
        onOpenDia={(d) => setDia(d)}
      />
    )
  }

  return <ListaTrilhas onOpenTrilha={setTrilha} />
}
