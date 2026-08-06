import { useMemo } from 'react'
import { Check } from 'lucide-react'
import DesafioCard from '../components/DesafioCard'
import { DESAFIOS, getDesafioDaSemana } from '../data/desafios'
import { useDesafiosFeitos } from '../hooks/useDesafiosFeitos'

export default function DesafiosSection() {
  const { isFeito, toggleFeito } = useDesafiosFeitos()
  const desafio = useMemo(() => getDesafioDaSemana(), [])
  const historico = DESAFIOS.filter((d) => d.id !== desafio.id)

  return (
    <>
      <div>
        <h2 className="font-serif text-2xl italic text-white sm:text-3xl">Desafios</h2>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-label text-white/70">
          Um desafio novo por semana pra viver com a criança
        </p>
      </div>

      <div className="mt-6">
        <DesafioCard desafio={desafio} isFeito={isFeito(desafio.id)} onToggle={toggleFeito} />
      </div>

      <div className="mt-10">
        <h3 className="font-mono text-xs uppercase tracking-label text-white/70">
          Histórico de desafios
        </h3>
        <ul className="mt-3 space-y-2 border-t border-white/15 pt-4">
          {historico.map((d) => {
            const feito = isFeito(d.id)
            return (
              <li key={d.id}>
                <button
                  onClick={() => toggleFeito(d.id)}
                  className="flex w-full items-start gap-3 rounded-sm border border-hairline bg-card px-4 py-3 text-left transition-colors hover:border-ink-soft"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      feito ? 'border-adults bg-adults-soft text-adults' : 'border-hairline text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block font-serif text-base text-ink">{d.titulo}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                      {d.descricao}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
