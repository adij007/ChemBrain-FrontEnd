import type { DrugCandidate } from '../../types/payload'
import { EvidenceBadge } from '../table/EvidenceBadge'
import { SafetyBadge } from '../table/SafetyBadge'

export function CardHeader({ drug }: { drug: DrugCandidate }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-primary">{drug.drug_name}</h2>
        <p className="text-sm text-secondary">
          {drug.approved_indication} - {drug.mechanism_tag}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <EvidenceBadge level={drug.evidence_level} />
        <SafetyBadge level={drug.safety_level} />
      </div>
    </div>
  )
}
