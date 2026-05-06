import { MonoValue } from '../ui/MonoValue'
import { SectionLabel } from '../ui/SectionLabel'

interface Props {
  interactionType: string
  residues: string[]
  functionalGroups: string[]
}

export function BondSummary({ interactionType, residues, functionalGroups }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 border border-border p-4 md:grid-cols-3">
      <div>
        <SectionLabel>Interaction</SectionLabel>
        <MonoValue>{interactionType}</MonoValue>
      </div>
      <div>
        <SectionLabel>Residues</SectionLabel>
        <MonoValue>{residues.join(' | ')}</MonoValue>
      </div>
      <div>
        <SectionLabel>Functional Groups</SectionLabel>
        <MonoValue>{functionalGroups.join(' | ')}</MonoValue>
      </div>
    </div>
  )
}
