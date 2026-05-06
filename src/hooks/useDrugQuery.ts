import { useQuery } from '@tanstack/react-query'
import { fetchDrug } from '../api/client'
import type { DrugCandidate } from '../types/payload'

export function useDrugQuery(drugId: string, initialData?: DrugCandidate) {
  return useQuery({
    queryKey: ['drug', drugId],
    queryFn: () => fetchDrug(drugId),
    enabled: !!drugId,
    initialData,
    staleTime: 1000 * 60 * 5,
  })
}
