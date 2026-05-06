import { useQuery } from '@tanstack/react-query'
import { fetchCondition } from '../api/client'

export function useConditionResults(conditionId: string | null) {
  return useQuery({
    queryKey: ['condition', conditionId],
    queryFn: () => fetchCondition(conditionId!),
    enabled: !!conditionId,
    staleTime: 1000 * 60 * 5,
  })
}
