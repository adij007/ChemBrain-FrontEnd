import { useState } from 'react'
import type { DrugCandidate } from '../../types/payload'
import { useDrugQuery } from '../../hooks/useDrugQuery'
import { useLLMMode } from '../../hooks/useLLMMode'
import { Divider } from '../ui/Divider'
import { MonoValue } from '../ui/MonoValue'
import { SectionLabel } from '../ui/SectionLabel'
import { BondSummary } from './BondSummary'
import { CardHeader } from './CardHeader'
import { FormulaBlock } from './FormulaBlock'
import { LLMSection } from './LLMSection'
import { LoadLLMButton } from './LoadLLMButton'
import { SimulationViewer } from './SimulationViewer'

export function DrugCard({ drug }: { drug: DrugCandidate }) {
  const [llmEnabled, setLlmEnabled] = useState(false)
  const { data: detailDrug } = useDrugQuery(drug.drug_id, drug)
  const { data: llmData, isLoading: llmLoading } = useLLMMode(drug.drug_id, llmEnabled)
  const currentDrug = detailDrug ?? drug
  const llmLoaded = !!llmData

  return (
    <div className="space-y-6 border-t border-border bg-background p-4 sm:p-6">
      <CardHeader drug={currentDrug} />

      <Divider />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <SectionLabel>Target</SectionLabel>
          <MonoValue>{currentDrug.target_name}</MonoValue>
        </div>
        <div>
          <SectionLabel>Pathway</SectionLabel>
          <MonoValue className="text-xs">{currentDrug.target_pathway}</MonoValue>
        </div>
        <div>
          <SectionLabel>IC50</SectionLabel>
          <MonoValue>
            {currentDrug.ic50_value} {currentDrug.ic50_unit}
          </MonoValue>
        </div>
        <div>
          <SectionLabel>Assays</SectionLabel>
          <MonoValue>{currentDrug.assay_count} independent</MonoValue>
        </div>
        <div>
          <SectionLabel>Formula</SectionLabel>
          <MonoValue>{currentDrug.molecular_formula}</MonoValue>
        </div>
        <div>
          <SectionLabel>PDB ID</SectionLabel>
          <MonoValue>{currentDrug.pdb_id}</MonoValue>
        </div>
        <div>
          <SectionLabel>UniProt</SectionLabel>
          <MonoValue>{currentDrug.uniprot_id}</MonoValue>
        </div>
        <div>
          <SectionLabel>Adverse Effects</SectionLabel>
          <p className="font-mono text-xs text-secondary">{currentDrug.adverse_effects.join(', ')}</p>
        </div>
      </div>

      <div>
        <SectionLabel>SMILES</SectionLabel>
        <MonoValue className="block break-all text-xs">{currentDrug.smiles}</MonoValue>
      </div>

      <BondSummary
        interactionType={currentDrug.interaction_type}
        residues={currentDrug.binding_residues}
        functionalGroups={currentDrug.functional_groups}
      />

      <Divider />

      <FormulaBlock block={currentDrug.simulation.formula_block} />

      <SimulationViewer html={currentDrug.simulation.visualization_html} />

      <Divider />

      {llmLoaded && llmData ? (
        <LLMSection
          mechanistic_rationale={llmData.mechanistic_rationale ?? ''}
          reaction_brief={llmData.reaction_brief ?? ''}
          simulation_narrative={llmData.simulation.narrative ?? ''}
          bond_summary={llmData.bond_summary ?? ''}
        />
      ) : (
        <LoadLLMButton onClick={() => setLlmEnabled(true)} isLoading={llmLoading} loaded={llmLoaded} />
      )}
    </div>
  )
}
