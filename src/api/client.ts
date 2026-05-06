import type { ConditionResult, DrugCandidate } from '../types/payload'
import { Routes } from './routes'

export async function fetchCondition(id: string): Promise<ConditionResult> {
  const res = await fetch(Routes.condition(id))
  if (!res.ok) throw new Error(`Condition fetch failed: ${res.status}`)
  return res.json() as Promise<ConditionResult>
}

export async function fetchDrug(id: string): Promise<DrugCandidate> {
  const res = await fetch(Routes.drug(id))
  if (!res.ok) throw new Error(`Drug fetch failed: ${res.status}`)
  return res.json() as Promise<DrugCandidate>
}

export async function fetchDrugLLM(id: string): Promise<DrugCandidate> {
  const res = await fetch(Routes.drugLLM(id))
  if (!res.ok) throw new Error(`LLM fetch failed: ${res.status}`)
  return res.json() as Promise<DrugCandidate>
}
