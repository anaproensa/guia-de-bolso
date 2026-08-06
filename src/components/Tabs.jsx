const TABS = [
  { key: 'criancas', label: 'Crianças' },
  { key: 'adultos', label: 'Adultos' },
]

export default function Tabs({ active, onChange }) {
  return (
    <div role="tablist" aria-label="Área do guia" className="flex gap-2">
      {TABS.map((tab) => {
        const isActive = tab.key === active
        const accent = tab.key === 'criancas' ? 'kids' : 'adults'
        return (
          <button
            key={tab.key}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={`rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-label transition-colors ${
              isActive
                ? accent === 'kids'
                  ? 'border-kids bg-kids-soft text-kids'
                  : 'border-adults bg-adults-soft text-adults'
                : 'border-white/25 bg-transparent text-white/70 hover:border-white/50 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
