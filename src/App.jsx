import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import Header from './components/Header'
import Tabs from './components/Tabs'
import SearchBar from './components/SearchBar'
import SituationCard from './components/SituationCard'
import SituationDetail from './components/SituationDetail'
import NewSituationForm from './components/NewSituationForm'
import Footer from './components/Footer'
import { useSituations } from './hooks/useSituations'

export default function App() {
  const { situations, addSituation } = useSituations()
  const [activeTab, setActiveTab] = useState('criancas')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const isKids = activeTab === 'criancas'
  const accentText = isKids ? 'text-kids' : 'text-adults'
  const accentBorder = isKids ? 'border-kids' : 'border-adults'

  const filtered = useMemo(() => {
    const inTab = situations.filter((s) => s.area === activeTab)
    if (!query.trim()) return inTab
    const q = query.trim().toLowerCase()
    return inTab.filter((s) => {
      const haystack = [s.title, s.faixa, s.id, ...(s.sinais || [])].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  }, [situations, activeTab, query])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSelected(null)
    setQuery('')
  }

  const handleSave = (data) => {
    const created = addSituation(data)
    setShowForm(false)
    setActiveTab(created.area)
    setSelected(created)
  }

  return (
    <div className="min-h-screen pb-16">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {selected ? (
          <SituationDetail situation={selected} onBack={() => setSelected(null)} />
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Tabs active={activeTab} onChange={handleTabChange} />
              <button
                onClick={() => setShowForm(true)}
                className={`flex items-center justify-center gap-2 rounded-sm border ${accentBorder} px-4 py-2 font-mono text-xs uppercase tracking-label ${accentText} hover:bg-card`}
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} />
                Nova situação
              </button>
            </div>

            <div className="mt-6">
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder={
                  isKids ? 'Buscar situação sobre crianças…' : 'Buscar situação sobre adultos…'
                }
              />
            </div>

            {filtered.length === 0 ? (
              <p className="mt-16 text-center font-mono text-xs uppercase tracking-label text-ink-soft">
                Nenhuma situação encontrada
              </p>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((situation) => (
                  <SituationCard key={situation.id} situation={situation} onOpen={setSelected} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {showForm && (
        <NewSituationForm
          defaultArea={activeTab}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}

      <Footer />
    </div>
  )
}
