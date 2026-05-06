import type { ColumnDef } from '@tanstack/react-table'
import type { DrugCandidate, EvidenceLevel, SafetyLevel } from '../../types/payload'
import { EvidenceBadge } from './EvidenceBadge'
import { SafetyBadge } from './SafetyBadge'
import { ScoreCell } from './ScoreCell'
import { MonoValue } from '../ui/MonoValue'

export const columns: ColumnDef<DrugCandidate>[] = [
  {
    accessorKey: 'drug_name',
    header: 'Drug',
    cell: ({ getValue }) => <span className="text-sm font-medium text-primary">{getValue<string>()}</span>,
  },
  {
    accessorKey: 'approved_indication',
    header: 'Approved For',
    cell: ({ getValue }) => <span className="text-sm text-secondary">{getValue<string>()}</span>,
  },
  {
    accessorKey: 'target_name',
    header: 'Target',
    cell: ({ getValue }) => <MonoValue>{getValue<string>()}</MonoValue>,
  },
  {
    accessorKey: 'ic50_value',
    header: 'IC50',
    cell: ({ row }) => (
      <MonoValue>
        {row.original.ic50_value} {row.original.ic50_unit}
      </MonoValue>
    ),
  },
  {
    accessorKey: 'genetic_evidence_score',
    header: 'Evidence Score',
    cell: ({ getValue }) => <MonoValue>{getValue<number>().toFixed(2)}</MonoValue>,
  },
  {
    accessorKey: 'evidence_level',
    header: 'Evidence Tier',
    cell: ({ getValue }) => <EvidenceBadge level={getValue<EvidenceLevel>()} />,
  },
  {
    accessorKey: 'safety_level',
    header: 'Safety',
    cell: ({ getValue }) => <SafetyBadge level={getValue<SafetyLevel>()} />,
  },
  {
    accessorKey: 'composite_score',
    header: 'Score',
    cell: ({ getValue }) => <ScoreCell value={getValue<number>()} />,
  },
]
