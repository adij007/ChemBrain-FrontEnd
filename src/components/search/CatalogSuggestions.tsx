import type { CatalogEntry } from '../../catalog/loader'

interface Props {
  suggestions: CatalogEntry[]
  onSelect: (entry: CatalogEntry) => void
}

export function CatalogSuggestions({ suggestions, onSelect }: Props) {
  if (!suggestions.length) return null

  return (
    <div className="absolute left-0 right-0 top-full z-50 max-h-64 overflow-y-auto border border-t-0 border-border bg-surface">
      {suggestions.map((entry) => (
        <button
          key={entry.id}
          type="button"
          onClick={() => onSelect(entry)}
          className="w-full border-b border-border px-4 py-3 text-left transition-colors duration-200 ease-out last:border-b-0 hover:bg-background"
        >
          <span className="text-sm text-primary">{entry.name}</span>
          <span className="ml-3 font-mono text-xs text-secondary">{entry.tags.slice(0, 3).join(' | ')}</span>
        </button>
      ))}
    </div>
  )
}
