import type {
  OpenFdaLabelResponse,
  OpenFdaEnforcementResponse,
  OpenFdaErrorResponse,
  DrugLabelResult,
  EnforcementResult,
} from '../types/openfda'

const BASE_URL = 'https://api.fda.gov'

export class OpenFdaNotFoundError extends Error {
  constructor(query: string) {
    super(`No FDA label found for "${query}".`)
    this.name = 'OpenFdaNotFoundError'
  }
}

export class OpenFdaRequestError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'OpenFdaRequestError'
  }
}

function escapeQuery(term: string): string {
  // openFDA (Lucene syntax) - wrap in quotes for phrase matching, escape internal quotes
  return term.replace(/"/g, '\\"').trim()
}

async function safeFetchJson<T>(url: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(url)
  } catch {
    throw new OpenFdaRequestError(
      'Could not reach the FDA database. Check your connection and try again.'
    )
  }

  const body = (await response.json().catch(() => null)) as T | OpenFdaErrorResponse | null

  if (!response.ok || !body) {
    const errBody = body as OpenFdaErrorResponse | null
    if (errBody?.error?.code === 'NOT_FOUND') {
      throw new OpenFdaNotFoundError('')
    }
    throw new OpenFdaRequestError(
      errBody?.error?.message ?? `The FDA database returned an unexpected error (${response.status}).`
    )
  }

  return body as T
}

/**
 * Search FDA drug labels by brand or generic name.
 * Tries brand_name first, falls back to generic_name, then a broad full-text search.
 */
export async function searchDrugLabel(term: string): Promise<DrugLabelResult[]> {
  const q = escapeQuery(term)
  if (!q) return []

  const queries = [
    `openfda.brand_name:"${q}"`,
    `openfda.generic_name:"${q}"`,
    `openfda.substance_name:"${q}"`,
    `openfda.brand_name:${q}*`,
  ]

  for (const search of queries) {
    const url = `${BASE_URL}/drug/label.json?search=${encodeURIComponent(search)}&limit=5`
    try {
      const data = await safeFetchJson<OpenFdaLabelResponse>(url)
      if (data.results?.length) return data.results
    } catch (err) {
      if (err instanceof OpenFdaNotFoundError) continue
      throw err
    }
  }

  throw new OpenFdaNotFoundError(term)
}

/**
 * Look up active/recent recall (enforcement) records for a product description.
 * Returns an empty array when nothing is found (recalls are the exception, not the rule).
 */
export async function searchRecalls(term: string): Promise<EnforcementResult[]> {
  const q = escapeQuery(term)
  if (!q) return []

  const search = `product_description:"${q}"`
  const url = `${BASE_URL}/drug/enforcement.json?search=${encodeURIComponent(
    search
  )}&sort=recall_initiation_date:desc&limit=5`

  try {
    const data = await safeFetchJson<OpenFdaEnforcementResponse>(url)
    return data.results ?? []
  } catch (err) {
    if (err instanceof OpenFdaNotFoundError) return []
    throw err
  }
}

/** Type-ahead suggestions drawn from brand_name via openFDA's count aggregation. */
export async function suggestBrandNames(prefix: string): Promise<string[]> {
  const q = escapeQuery(prefix)
  if (q.length < 2) return []

  const search = `openfda.brand_name:${q}*`
  const url = `${BASE_URL}/drug/label.json?search=${encodeURIComponent(
    search
  )}&count=openfda.brand_name.exact&limit=8`

  try {
    const data = await safeFetchJson<{ results: { term: string; count: number }[] }>(url)
    return (data.results ?? []).map((r) => titleCase(r.term))
  } catch {
    return []
  }
}

function titleCase(s: string): string {
  return s
    .toLowerCase()
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ')
}

/**
 * Find OTC products whose label indications/purpose mention a symptom or
 * condition (e.g. "headache", "allergies"). Used by the symptom explorer —
 * purely informational surfacing of what the FDA label says a product is
 * FOR, never a personalized recommendation.
 */
export async function searchByIndication(term: string, limit = 6): Promise<DrugLabelResult[]> {
  const q = escapeQuery(term)
  const search = `(indications_and_usage:"${q}"+purpose:"${q}")+AND+openfda.product_type:"HUMAN OTC DRUG"`
  const url = `${BASE_URL}/drug/label.json?search=${encodeURIComponent(search)}&limit=${limit}`

  try {
    const data = await safeFetchJson<OpenFdaLabelResponse>(url)
    return data.results ?? []
  } catch (err) {
    if (err instanceof OpenFdaNotFoundError) return []
    throw err
  }
}

/** Fetch a single label by exact brand/generic name, for the compare & interaction-check tools. */
export async function fetchSingleLabel(term: string): Promise<DrugLabelResult | null> {
  try {
    const results = await searchDrugLabel(term)
    return results[0] ?? null
  } catch {
    return null
  }
}
