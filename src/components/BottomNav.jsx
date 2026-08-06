import { BookMarked, Puzzle, Route, Sprout, Trophy } from 'lucide-react'

const NAV_ITEMS = [
  { key: 'guia', label: 'Guia', icon: BookMarked },
  { key: 'trilhas', label: 'Trilhas', icon: Route },
  { key: 'desafios', label: 'Desafios', icon: Trophy },
  { key: 'fases', label: 'Fases', icon: Sprout },
  { key: 'atividades', label: 'Atividades', icon: Puzzle },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-card">
      <div className="mx-auto flex max-w-5xl items-stretch justify-around px-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = item.key === active
          return (
            <button
              key={item.key}
              onClick={() => onChange(item.key)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 font-mono text-[10px] uppercase tracking-label transition-colors ${
                isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={isActive ? 2 : 1.5} />
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
