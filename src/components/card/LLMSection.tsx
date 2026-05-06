import { SectionLabel } from '../ui/SectionLabel'

interface LLMSectionProps {
  mechanistic_rationale: string
  reaction_brief: string
  simulation_narrative: string
  bond_summary: string
}

export function LLMSection({
  mechanistic_rationale,
  reaction_brief,
  simulation_narrative,
  bond_summary,
}: LLMSectionProps) {
  return (
    <div className="space-y-6">
      <div>
        <SectionLabel>Mechanistic Rationale</SectionLabel>
        <p className="text-sm leading-relaxed text-primary">{mechanistic_rationale}</p>
      </div>

      <div className="border-t border-border pt-4">
        <SectionLabel>Molecular Reaction Brief</SectionLabel>
        <p className="text-sm leading-relaxed text-primary">{reaction_brief}</p>
      </div>

      <div className="border-t border-border pt-4">
        <SectionLabel>Reaction Simulation</SectionLabel>
        <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-primary">
          {simulation_narrative}
        </pre>
      </div>

      <div className="border-t border-border pt-4">
        <SectionLabel>Bond Interaction Summary</SectionLabel>
        <p className="font-mono text-sm text-accent">{bond_summary}</p>
      </div>
    </div>
  )
}
