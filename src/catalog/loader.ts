import type { ConditionKind } from '../types/payload'
import type { CatalogEntry } from '../types/catalog'

export type { CatalogEntry }

const catalogFiles: Record<ConditionKind, string> = {
  disease: '/catalog/diseases.json',
  virus: '/catalog/viruses.json',
  bacteria: '/catalog/bacteria.json',
  parasite: '/catalog/parasites.json',
}

const cache: Partial<Record<ConditionKind, CatalogEntry[]>> = {}

export async function loadCatalog(kind: ConditionKind): Promise<CatalogEntry[]> {
  if (cache[kind]) return cache[kind]
  const res = await fetch(catalogFiles[kind])
  if (!res.ok) throw new Error(`Catalog fetch failed: ${res.status}`)
  const data = (await res.json()) as CatalogEntry[]
  cache[kind] = data
  return data
}

export function searchCatalog(entries: CatalogEntry[], query: string): CatalogEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return []

  return entries
    .filter(
      (entry) =>
        entry.name.toLowerCase().includes(q) ||
        entry.synonyms.some((synonym) => synonym.toLowerCase().includes(q)) ||
        entry.tags.some((tag) => tag.toLowerCase().includes(q)),
    )
    .slice(0, 8)
}
