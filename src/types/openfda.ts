// Shapes reflect the subset of fields we actually use from the
// openFDA /drug/label and /drug/enforcement endpoints.
// Full schema: https://open.fda.gov/apis/drug/label/

export interface OpenFdaMeta {
  brand_name?: string[]
  generic_name?: string[]
  manufacturer_name?: string[]
  substance_name?: string[]
  route?: string[]
  product_type?: string[]
  pharm_class_epc?: string[]
  pharm_class_cs?: string[]
  rxcui?: string[]
  spl_id?: string[]
}

export interface DrugLabelResult {
  id: string
  openfda: OpenFdaMeta
  purpose?: string[]
  indications_and_usage?: string[]
  dosage_and_administration?: string[]
  warnings?: string[]
  warnings_and_cautions?: string[]
  boxed_warning?: string[]
  adverse_reactions?: string[]
  drug_interactions?: string[]
  contraindications?: string[]
  do_not_use?: string[]
  ask_doctor?: string[]
  ask_doctor_or_pharmacist?: string[]
  stop_use?: string[]
  pregnancy_or_breast_feeding?: string[]
  overdosage?: string[]
  active_ingredient?: string[]
  inactive_ingredient?: string[]
  storage_and_handling?: string[]
  effective_time?: string[]
}

export interface OpenFdaLabelResponse {
  meta: {
    results: { total: number }
  }
  results: DrugLabelResult[]
}

export interface EnforcementResult {
  recall_number: string
  reason_for_recall: string
  status: string
  distribution_pattern?: string
  product_description: string
  recalling_firm: string
  classification: string
  recall_initiation_date: string
  report_date: string
  voluntary_mandated?: string
}

export interface OpenFdaEnforcementResponse {
  meta: {
    results: { total: number }
  }
  results: EnforcementResult[]
}

export interface OpenFdaErrorResponse {
  error: {
    code: string
    message: string
  }
}
