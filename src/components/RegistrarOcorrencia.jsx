import { useState } from 'react'
import { Check, UserPlus } from 'lucide-react'
import { useFilhos } from '../hooks/useFilhos'
import { useOcorrencias } from '../hooks/useOcorrencias'

export default function RegistrarOcorrencia({ situation, onOpenFilhos }) {
  const { filhos } = useFilhos()
  const { addOcorrencia } = useOcorrencias()
  const [escolhendo, setEscolhendo] = useState(false)
  const [registradoPara, setRegistradoPara] = useState(null)

  const registrar = (filho) => {
    addOcorrencia({
      situacaoId: situation.id,
      situacaoTitulo: situation.title,
      filhoId: filho.id,
    })
    setRegistradoPara(filho)
    setEscolhendo(false)
  }

  if (registradoPara) {
    return (
      <div className="flex items-center gap-2 rounded-sm border border-kids bg-kids-soft px-4 py-3 font-mono text-xs uppercase tracking-label text-kids">
        <Check className="h-4 w-4" strokeWidth={1.5} />
        Registrado para {registradoPara.nome}
      </div>
    )
  }

  if (filhos.length === 0) {
    return (
      <div className="rounded-sm border border-hairline bg-card p-5">
        <p className="text-sm text-ink-soft">
          Cadastre um filho para poder registrar quando essa situação acontecer.
        </p>
        <button
          onClick={onOpenFilhos}
          className="mt-3 flex items-center gap-2 rounded-sm border border-hairline px-4 py-2 font-mono text-xs uppercase tracking-label text-ink-soft hover:border-ink-soft hover:text-ink"
        >
          <UserPlus className="h-4 w-4" strokeWidth={1.5} />
          Cadastrar filho
        </button>
      </div>
    )
  }

  if (escolhendo) {
    return (
      <div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-label text-ink-soft">
          Registrar pra qual filho?
        </p>
        <div className="flex flex-wrap gap-2">
          {filhos.map((filho) => (
            <button
              key={filho.id}
              onClick={() => registrar(filho)}
              className="rounded-sm border border-hairline px-3 py-1.5 text-sm text-ink hover:border-kids hover:text-kids"
            >
              {filho.nome}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={() => (filhos.length === 1 ? registrar(filhos[0]) : setEscolhendo(true))}
      className="flex items-center gap-2 rounded-sm border border-kids px-4 py-2 font-mono text-xs uppercase tracking-label text-kids hover:bg-kids-soft"
    >
      <Check className="h-4 w-4" strokeWidth={1.5} />
      Registrar ocorrência
    </button>
  )
}
