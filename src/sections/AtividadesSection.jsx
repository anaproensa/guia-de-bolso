import { useMemo, useState } from 'react'
import { ArrowLeft, Layers, ListChecks, Package } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import { ATIVIDADES, OBJETIVOS } from '../data/atividades'

function ListaAtividades({ onOpenAtividade }) {
  const [query, setQuery] = useState('')
  const [objetivo, setObjetivo] = useState(null)

  const filtradas = useMemo(() => {
    let lista = ATIVIDADES
    if (objetivo) {
      lista = lista.filter((a) => a.objetivos.includes(objetivo))
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      lista = lista.filter((a) => {
        const haystack = [a.titulo, a.faixa, ...a.objetivos, a.comoFazer].join(' ').toLowerCase()
        return haystack.includes(q)
      })
    }
    return lista
  }, [query, objetivo])

  return (
    <>
      <div>
        <h2 className="font-serif text-2xl italic text-white sm:text-3xl">Atividades</h2>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-label text-white/70">
          Banco de atividades e jogos por objetivo
        </p>
      </div>

      <div className="mt-6">
        <SearchBar value={query} onChange={setQuery} placeholder="Buscar atividade…" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setObjetivo(null)}
          className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-label transition-colors ${
            objetivo === null
              ? 'border-kids bg-kids-soft text-kids'
              : 'border-white/25 text-white/70 hover:border-white/50 hover:text-white'
          }`}
        >
          Todos
        </button>
        {OBJETIVOS.map((obj) => (
          <button
            key={obj}
            onClick={() => setObjetivo(obj === objetivo ? null : obj)}
            className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-label transition-colors ${
              objetivo === obj
                ? 'border-kids bg-kids-soft text-kids'
                : 'border-white/25 text-white/70 hover:border-white/50 hover:text-white'
            }`}
          >
            {obj}
          </button>
        ))}
      </div>

      {filtradas.length === 0 ? (
        <p className="mt-16 text-center font-mono text-xs uppercase tracking-label text-white/70">
          Nenhuma atividade encontrada
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtradas.map((atividade) => (
            <button
              key={atividade.id}
              onClick={() => onOpenAtividade(atividade)}
              className="flex flex-col rounded-sm border border-hairline bg-card p-5 text-left transition-colors hover:border-ink-soft"
            >
              <span className="font-mono text-[11px] uppercase tracking-label text-kids">
                {atividade.faixa}
              </span>
              <h3 className="mt-2 font-serif text-lg leading-snug text-ink">{atividade.titulo}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{atividade.comoFazer}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {atividade.objetivos.map((obj) => (
                  <span
                    key={obj}
                    className="rounded-sm bg-kids-soft px-2 py-0.5 font-mono text-[9px] uppercase tracking-label text-kids"
                  >
                    {obj}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

function DetalheAtividade({ atividade, onBack }) {
  return (
    <>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Atividades
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-label text-kids">{atividade.faixa}</span>
        <h2 className="mt-2 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
          {atividade.titulo}
        </h2>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {atividade.objetivos.map((obj) => (
            <span
              key={obj}
              className="rounded-sm bg-kids-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-label text-kids"
            >
              {obj}
            </span>
          ))}
        </div>

        {atividade.materiais && (
          <section className="mt-8">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
              <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
                Materiais necessários
              </h3>
            </div>
            <p className="mt-3 border-t border-hairline pt-3 text-sm leading-relaxed text-ink">
              {atividade.materiais}
            </p>
          </section>
        )}

        <section className="mt-8">
          <div className="flex items-center gap-2">
            <ListChecks className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
            <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">Como fazer</h3>
          </div>
          <p className="mt-3 border-t border-hairline pt-3 text-sm leading-relaxed text-ink">
            {atividade.comoFazer}
          </p>
        </section>

        {atividade.origem && (
          <section className="mt-8 flex items-center gap-2 border-t border-hairline pt-6">
            <Layers className="h-4 w-4 text-ink-soft" strokeWidth={1.5} />
            <p className="font-mono text-[11px] uppercase tracking-label text-ink-soft">
              Também aparece na situação: {atividade.origem}
            </p>
          </section>
        )}
      </div>
    </>
  )
}

export default function AtividadesSection() {
  const [atividade, setAtividade] = useState(null)

  if (atividade) {
    return <DetalheAtividade atividade={atividade} onBack={() => setAtividade(null)} />
  }

  return <ListaAtividades onOpenAtividade={setAtividade} />
}
