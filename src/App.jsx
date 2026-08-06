import { useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import Footer from './components/Footer'
import GuiaSection from './sections/GuiaSection'
import TrilhasSection from './sections/TrilhasSection'
import DesafiosSection from './sections/DesafiosSection'
import FasesSection from './sections/FasesSection'
import AtividadesSection from './sections/AtividadesSection'
import FilhosSection from './sections/FilhosSection'

export default function App() {
  const [section, setSection] = useState('guia')
  const [filhosOpen, setFilhosOpen] = useState(false)
  const [faseAlvo, setFaseAlvo] = useState(null)

  const handleSectionChange = (key) => {
    setFilhosOpen(false)
    setSection(key)
  }

  const handleOpenFilhos = () => setFilhosOpen(true)

  const handleNavigateFase = (fase) => {
    setFaseAlvo(fase)
    setFilhosOpen(false)
    setSection('fases')
  }

  return (
    <div className="flex min-h-screen flex-col pb-16">
      <Header onOpenFilhos={handleOpenFilhos} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {filhosOpen ? (
          <FilhosSection onClose={() => setFilhosOpen(false)} onNavigateFase={handleNavigateFase} />
        ) : section === 'guia' ? (
          <GuiaSection onOpenFilhos={handleOpenFilhos} />
        ) : section === 'trilhas' ? (
          <TrilhasSection />
        ) : section === 'desafios' ? (
          <DesafiosSection />
        ) : section === 'fases' ? (
          <FasesSection faseAlvo={faseAlvo} onConsumeFaseAlvo={() => setFaseAlvo(null)} />
        ) : (
          <AtividadesSection />
        )}
      </main>

      <Footer />
      <BottomNav active={section} onChange={handleSectionChange} />
    </div>
  )
}
