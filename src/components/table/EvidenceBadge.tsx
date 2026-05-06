import type { EvidenceLevel } from '../../types/payload'

const config: Record<EvidenceLevel, { label: string; color: string }> = {
  approved: { label: 'Approved', color: 'border-success text-success' },
  clinical: { label: 'Clinical', color: 'border-accent text-accent' },
  preclinical: { label: 'Preclinical', color: 'border-warning text-warning' },
  hypothetical: { label: 'Hypothetical', color: 'border-secondary text-secondary' },
}

export function EvidenceBadge({ level }: { level: EvidenceLevel }) {
  const { label, color } = config[level]
  return <span className={`border px-2 py-0.5 font-mono text-xs ${color}`}>{label}</span>
}
