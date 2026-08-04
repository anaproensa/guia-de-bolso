import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative flex-1">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
        strokeWidth={1.5}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Buscar situação"
        className="w-full rounded-sm border border-hairline bg-card py-2 pl-9 pr-3 font-sans text-sm text-ink placeholder:text-ink-soft/70 focus-visible:border-ink"
      />
    </div>
  )
}
