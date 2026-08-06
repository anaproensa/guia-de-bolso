import { useState } from 'react'
import { ArrowLeft, Plus, Sprout } from 'lucide-react'
import { useFilhos } from '../hooks/useFilhos'
import { useOcorrencias } from '../hooks/useOcorrencias'
import { getFaseParaIdade } from '../data/fases'

function anosLabel(idade) {
  return `${idade} ${idade === 1 ? 'ano' : 'anos'}`
}

function ListaFilhos({ filhos, onAdd, onOpenFilho, onClose }) {
  return (
    <>
      <button
        onClick={onClose}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Voltar
      </button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl italic text-white sm:text-3xl">Meus filhos</h2>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-label text-white/70">
            Perfis e histórico de situações
          </p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-2 rounded-sm border border-white/30 px-4 py-2 font-mono text-xs uppercase tracking-label text-white hover:border-card hover:bg-card hover:text-ink"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Adicionar filho
        </button>
      </div>

      {filhos.length === 0 ? (
        <p className="mt-16 text-center font-mono text-xs uppercase tracking-label text-white/70">
          Nenhum filho cadastrado ainda
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filhos.map((filho) => (
            <button
              key={filho.id}
              onClick={() => onOpenFilho(filho)}
              className="flex flex-col rounded-sm border border-hairline bg-card p-5 text-left transition-colors hover:border-ink-soft"
            >
              <h3 className="font-serif text-lg text-ink">{filho.nome}</h3>
              <span className="mt-1 font-mono text-[11px] uppercase tracking-label text-ink-soft">
                {anosLabel(filho.idade)}
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

function NovoFilho({ onSave, onCancel }) {
  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nome.trim() || idade === '') return
    onSave({ nome: nome.trim(), idade: Number(idade) })
  }

  return (
    <>
      <button
        onClick={onCancel}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Meus filhos
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <h2 className="font-serif text-2xl italic text-ink">Novo filho</h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-label text-ink-soft">Nome</span>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-hairline bg-paper px-3 py-2 text-sm text-ink focus-visible:border-ink"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-label text-ink-soft">Idade</span>
            <input
              type="number"
              min="0"
              max="18"
              required
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-hairline bg-paper px-3 py-2 text-sm text-ink focus-visible:border-ink"
            />
          </label>
          <div className="flex justify-end gap-3 border-t border-hairline pt-5">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-sm border border-hairline px-4 py-2 font-mono text-xs uppercase tracking-label text-ink-soft hover:text-ink"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-sm border border-ink bg-ink px-4 py-2 font-mono text-xs uppercase tracking-label text-paper hover:bg-ink/90"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

function PerfilFilho({ filho, onBack, onNavigateFase }) {
  const { porFilho } = useOcorrencias()
  const historico = porFilho(filho.id)
  const fase = getFaseParaIdade(filho.idade)

  return (
    <>
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-label text-white/70 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Meus filhos
      </button>

      <div className="rounded-sm border border-hairline bg-card p-6 sm:p-10">
        <h2 className="font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
          {filho.nome}
        </h2>
        <p className="mt-2 font-mono text-xs uppercase tracking-label text-ink-soft">
          {anosLabel(filho.idade)}
        </p>

        {fase && (
          <button
            onClick={() => onNavigateFase(fase)}
            className="mt-6 flex w-full items-center justify-between gap-3 rounded-sm border border-kids bg-kids-soft px-4 py-3 text-left text-kids transition-colors hover:border-kids"
          >
            <span className="flex items-center gap-2">
              <Sprout className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              <span className="font-mono text-xs uppercase tracking-label">
                Fase sugerida: {fase.faixa}
              </span>
            </span>
            <span className="shrink-0 font-mono text-xs uppercase tracking-label">Ver →</span>
          </button>
        )}

        <section className="mt-8 border-t border-hairline pt-6">
          <h3 className="font-mono text-xs uppercase tracking-label text-ink-soft">
            Histórico de situações
          </h3>
          {historico.length === 0 ? (
            <p className="mt-3 text-sm text-ink-soft">Nenhuma situação registrada ainda.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {historico.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between gap-3 border-b border-hairline pb-2 text-sm"
                >
                  <span className="text-ink">{o.situacaoTitulo}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-label text-ink-soft">
                    {new Date(o.data).toLocaleDateString('pt-BR')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}

export default function FilhosSection({ onClose, onNavigateFase }) {
  const { filhos, addFilho } = useFilhos()
  const [view, setView] = useState('lista')

  if (view === 'novo') {
    return (
      <NovoFilho
        onCancel={() => setView('lista')}
        onSave={(data) => setView(addFilho(data))}
      />
    )
  }

  if (view !== 'lista') {
    return <PerfilFilho filho={view} onBack={() => setView('lista')} onNavigateFase={onNavigateFase} />
  }

  return (
    <ListaFilhos filhos={filhos} onAdd={() => setView('novo')} onOpenFilho={setView} onClose={onClose} />
  )
}
