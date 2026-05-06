import type { SafetyLevel } from '../../types/payload'

const config: Record<SafetyLevel, { label: string; color: string }> = {
  clean: { label: 'Clean', color: 'text-success' },
  moderate: { label: 'Moderate', color: 'text-warning' },
  severe: { label: 'Severe', color: 'text-danger' },
}

export function SafetyBadge({ level }: { level: SafetyLevel }) {
  const { label, color } = config[level]
  return <span className={`font-mono text-xs ${color}`}>{label}</span>
}
