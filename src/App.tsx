import { useMemo, useState } from 'react'
import { Shell } from './components/layout/Shell'
import { SearchBar } from './components/search/SearchBar'
import { CandidateTable } from './components/table/CandidateTable'
import { Spinner } from './components/ui/Spinner'
import { EmptyState } from './components/ui/EmptyState'
import { ErrorState } from './components/ui/ErrorState'
import { SectionLabel } from './components/ui/SectionLabel'
import { ScoreChart } from './components/viz/ScoreChart'
import { useConditionResults } from './hooks/useConditionResults'
import type { CatalogEntry } from './catalog/loader'

export default function App() {
  const [selectedCondition, setSelectedCondition] = useState<CatalogEntry | null>(null)
  const { data, isLoading, isError, error } = useConditionResults(selectedCondition?.id ?? null)

  const sortedCandidates = useMemo(
    () => [...(data?.candidates ?? [])].sort((a, b) => b.composite_score - a.composite_score),
    [data?.candidates],
  )

  return (
    <Shell>
      <div className="space-y-8">
        <div className="max-w-2xl">
          <SectionLabel>Query Condition</SectionLabel>
          <SearchBar onSelect={setSelectedCondition} />
        </div>

        {!selectedCondition && (
          <EmptyState message="Select a disease, virus, bacteria, or parasite to query the repurposing pipeline." />
        )}

        {isLoading && (
          <div className="flex items-center gap-3 py-12">
            <Spinner size={16} />
            <span className="font-mono text-sm text-secondary">Querying pipeline...</span>
          </div>
        )}

        {isError && <ErrorState message={(error as Error).message} />}

        {data && data.candidates.length === 0 && (
          <EmptyState message="No approved candidates found for this condition." />
        )}

        {data && data.candidates.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <SectionLabel>
                {data.candidates.length} candidates - {data.condition_name}
              </SectionLabel>
              <span className="font-mono text-xs text-secondary">Click a row to expand</span>
            </div>
            <ScoreChart candidates={sortedCandidates} />
            <CandidateTable candidates={sortedCandidates} />
          </div>
        )}
      </div>
    </Shell>
  )
}
