import type { FormulaBlock as FormulaBlockType } from '../../types/payload'
import { MonoValue } from '../ui/MonoValue'
import { SectionLabel } from '../ui/SectionLabel'

export function FormulaBlock({ block }: { block: FormulaBlockType }) {
  const {
    binding_free_energy,
    equilibrium_expression,
    dose_response,
    drug_properties,
    interaction_type,
    binding_residues,
  } = block

  return (
    <div className="space-y-4 border border-border p-4 shadow-line">
      <SectionLabel>Formula Summary</SectionLabel>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="space-y-1">
          <p className="font-mono text-xs text-secondary">Binding Free Energy</p>
          <MonoValue className="block text-primary">{binding_free_energy.formula}</MonoValue>
          <MonoValue className="block text-base text-accent">{binding_free_energy.value}</MonoValue>
          <p className="font-mono text-xs text-secondary">{binding_free_energy.note}</p>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-xs text-secondary">Binding Equilibrium</p>
          <MonoValue className="block text-xs leading-relaxed">{equilibrium_expression.formula}</MonoValue>
          <MonoValue className="block text-xs">{equilibrium_expression.kd}</MonoValue>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-xs text-secondary">Dose-Response</p>
          <MonoValue className="block text-xs leading-relaxed">{dose_response.formula}</MonoValue>
          <MonoValue className="block text-xs">{dose_response.ic50_anchor}</MonoValue>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-3">
        <div>
          <p className="font-mono text-xs text-secondary">MW</p>
          <MonoValue>{drug_properties.molecular_weight} Da</MonoValue>
        </div>
        <div>
          <p className="font-mono text-xs text-secondary">H-Donors</p>
          <MonoValue>{drug_properties.h_bond_donors}</MonoValue>
        </div>
        <div>
          <p className="font-mono text-xs text-secondary">H-Acceptors</p>
          <MonoValue>{drug_properties.h_bond_acceptors}</MonoValue>
        </div>
        <div>
          <p className="font-mono text-xs text-secondary">LogP</p>
          <MonoValue>{drug_properties.logp}</MonoValue>
        </div>
        <div>
          <p className="font-mono text-xs text-secondary">Lipinski</p>
          <MonoValue className={drug_properties.lipinski_compliant ? 'text-success' : 'text-danger'}>
            {drug_properties.lipinski_compliant ? 'Compliant' : 'Non-compliant'}
          </MonoValue>
        </div>
        <div>
          <p className="font-mono text-xs text-secondary">Interaction</p>
          <MonoValue>{interaction_type}</MonoValue>
        </div>
        <div>
          <p className="font-mono text-xs text-secondary">Binding Residues</p>
          <MonoValue>{binding_residues.join(' | ')}</MonoValue>
        </div>
      </div>
    </div>
  )
}
