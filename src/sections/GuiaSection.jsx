import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import Tabs from '../components/Tabs'
import SearchBar from '../components/SearchBar'
import SituationCard from '../components/SituationCard'
import SituationDetail from '../components/SituationDetail'
import NewSituationForm from '../components/NewSituationForm'
import DesafioCard from '../components/DesafioCard'
import { useSituations } from '../hooks/useSituations'
import { useDesafiosFeitos } from '../hooks/useDesafiosFeitos'
import { getDesafioDaSemana } from '../data/desafios'

export default function GuiaSection({ onOpenFilhos }) {
  const { situations, addSituation } = useSituations()
  const { isFeito, toggleFeito } = useDesafiosFeitos()
  const [activeTab, setActiveTab] = useState('criancas')
  const [adultosSub, setAdultosSub] = useState('geral')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const isKids = activeTab === 'criancas'
  const desafio = useMemo(() => getDesafioDaSemana(), [])

  const filtered = useMemo(() => {
    const inTab = situations.filter((s) => {
      if (s.area !== activeTab) return false
      if (activeTab === 'adultos') {
        const isCasal = s.subcategoria === 'casal'
        return adultosSub === 'casal' ? isCasal : !isCasal
      }
      return true
    })
    if (!query.trim()) return inTab
    const q = query.trim().toLowerCase()
    return inTab.filter((s) => {
      const haystack = [s.title, s.faixa, s.id, ...(s.sinais || [])].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  }, [situations, activeTab, adultosSub, query])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setAdultosSub('geral')
    setSelected(null)
    setQuery('')
  }

  const handleSave = (data) => {
    const created = addSituation(data)
    setShowForm(false)
    setActiveTab(created.area)
    setSelected(created)
  }

  if (selected) {
    return (
      <SituationDetail
        situation={selected}
        onBack={() => setSelected(null)}
        onOpenFilhos={onOpenFilhos}
      />
    )
  }

  return (
    <>
      <div className="mb-8">
        <DesafioCard desafio={desafio} isFeito={isFeito(desafio.id)} onToggle={toggleFeito} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs active={activeTab} onChange={handleTabChange} />
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center justify-center gap-2 rounded-sm border border-white/30 px-4 py-2 font-mono text-xs uppercase tracking-label text-white hover:border-card hover:bg-card hover:text-ink"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Nova situação
        </button>
      </div>

      {activeTab === 'adultos' && (
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setAdultosSub('geral')}
            className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-label transition-colors ${
              adultosSub === 'geral'
                ? 'border-adults bg-adults-soft text-adults'
                : 'border-white/25 text-white/70 hover:border-white/50 hover:text-white'
            }`}
          >
            Geral
          </button>
          <button
            onClick={() => setAdultosSub('casal')}
            className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-label transition-colors ${
              adultosSub === 'casal'
                ? 'border-adults bg-adults-soft text-adults'
                : 'border-white/25 text-white/70 hover:border-white/50 hover:text-white'
            }`}
          >
            Casal
          </button>
        </div>
      )}

      <div className="mt-6">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder={isKids ? 'Buscar situação sobre crianças…' : 'Buscar situação sobre adultos…'}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center font-mono text-xs uppercase tracking-label text-white/70">
          Nenhuma situação encontrada
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((situation) => (
            <SituationCard key={situation.id} situation={situation} onOpen={setSelected} />
          ))}
        </div>
      )}

      {showForm && (
        <NewSituationForm
          defaultArea={activeTab}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}
    </>
  )
}
