const BASE = 'http://localhost:8000'

export const Routes = {
  condition: (id: string) => `${BASE}/condition/${id}`,
  drug: (id: string) => `${BASE}/drug/${id}`,
  drugLLM: (id: string) => `${BASE}/drug/${id}?llm=1`,
}
