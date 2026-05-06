import { useQuery } from '@tanstack/react-query'
import { fetchDrugLLM } from '../api/client'

export function useLLMMode(drugId: string, enabled: boolean) {
  return useQuery({
    queryKey: ['drug', drugId, 'llm'],
    queryFn: () => fetchDrugLLM(drugId),
    enabled,
    staleTime: Infinity,
  })
}
