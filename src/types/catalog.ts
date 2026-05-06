import type { ConditionKind } from './payload'

export interface CatalogEntry {
  id: string
  name: string
  synonyms: string[]
  tags: string[]
  kind: ConditionKind
}
