import { useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import Footer from './components/Footer'
import GuiaSection from './sections/GuiaSection'
import TrilhasSection from './sections/TrilhasSection'
import DesafiosSection from './sections/DesafiosSection'
import FasesSection from './sections/FasesSection'
import AtividadesSection from './sections/AtividadesSection'

const SECTIONS = {
  guia: GuiaSection,
  trilhas: TrilhasSection,
  desafios: DesafiosSection,
  fases: FasesSection,
  atividades: AtividadesSection,
}

export default function App() {
  const [section, setSection] = useState('guia')
  const Section = SECTIONS[section]

  return (
    <div className="flex min-h-screen flex-col pb-16">
      <Header />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <Section />
      </main>

      <Footer />
      <BottomNav active={section} onChange={setSection} />
    </div>
  )
}
