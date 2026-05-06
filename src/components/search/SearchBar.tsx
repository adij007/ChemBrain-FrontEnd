import { useEffect, useRef, useState } from 'react'
import type { ConditionKind } from '../../types/payload'
import { CatalogEntry, loadCatalog, searchCatalog } from '../../catalog/loader'
import { KindSelector } from './KindSelector'
import { CatalogSuggestions } from './CatalogSuggestions'

interface Props {
  onSelect: (entry: CatalogEntry) => void
}

export function SearchBar({ onSelect }: Props) {
  const [kind, setKind] = useState<ConditionKind>('disease')
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<CatalogEntry[]>([])
  const [catalog, setCatalog] = useState<CatalogEntry[]>([])
  const [isFocused, setIsFocused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    loadCatalog(kind)
      .then((entries) => {
        if (active) setCatalog(entries)
      })
      .catch(() => {
        if (active) setCatalog([])
      })
    return () => {
      active = false
    }
  }, [kind])

  useEffect(() => {
    setSuggestions(isFocused ? searchCatalog(catalog, query) : [])
  }, [catalog, isFocused, query])

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsFocused(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [])

  function handleKindChange(nextKind: ConditionKind) {
    setKind(nextKind)
    setQuery('')
    setSuggestions([])
  }

  function handleSelect(entry: CatalogEntry) {
    setQuery(entry.name)
    setSuggestions([])
    setIsFocused(false)
    onSelect(entry)
  }

  return (
    <div className="space-y-2">
      <KindSelector value={kind} onChange={handleKindChange} />
      <div ref={containerRef} className="relative">
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={`Search ${kind}...`}
          className="w-full border border-border bg-surface px-4 py-3 font-mono text-sm text-primary transition-colors duration-200 ease-out placeholder:text-secondary focus:border-accent focus:outline-none"
        />
        <CatalogSuggestions suggestions={suggestions} onSelect={handleSelect} />
      </div>
    </div>
  )
}
