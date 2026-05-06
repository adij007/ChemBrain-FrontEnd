export type EvidenceLevel = 'approved' | 'clinical' | 'preclinical' | 'hypothetical'

export type SafetyLevel = 'clean' | 'moderate' | 'severe'

export type ConditionKind = 'disease' | 'virus' | 'bacteria' | 'parasite'

export interface DrugProperties {
  molecular_weight: number
  h_bond_donors: number
  h_bond_acceptors: number
  logp: number
  lipinski_compliant: boolean
}

export interface BindingFreeEnergy {
  formula: string
  value: string
  note: string
}

export interface EquilibriumExpression {
  formula: string
  kd: string
}

export interface DoseResponse {
  formula: string
  ic50_anchor: string
}

export interface FormulaBlock {
  binding_free_energy: BindingFreeEnergy
  equilibrium_expression: EquilibriumExpression
  dose_response: DoseResponse
  drug_properties: DrugProperties
  interaction_type: string
  binding_residues: string[]
}

export interface Simulation {
  formula_block: FormulaBlock
  visualization_html: string
  narrative?: string
}

export interface DrugCandidate {
  drug_id: string
  drug_name: string
  approved_indication: string
  target_name: string
  uniprot_id: string
  target_pathway: string
  ic50_value: number
  ic50_unit: string
  interaction_type: string
  binding_residues: string[]
  smiles: string
  molecular_formula: string
  functional_groups: string[]
  genetic_evidence_score: number
  adverse_effects: string[]
  pdb_id: string
  composite_score: number
  evidence_level: EvidenceLevel
  safety_level: SafetyLevel
  assay_count: number
  mechanism_tag: string
  simulation: Simulation
  mechanistic_rationale?: string
  reaction_brief?: string
  bond_summary?: string
}

export interface ConditionResult {
  condition_id: string
  condition_name: string
  kind: ConditionKind
  candidates: DrugCandidate[]
}
