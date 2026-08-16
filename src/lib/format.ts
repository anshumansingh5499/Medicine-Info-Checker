/**
 * openFDA label fields are arrays of raw SPL text blocks, often starting
 * with a redundant section header ("WARNINGS", "Dosage and Administration")
 * that we already render ourselves. Strip common leading headers and tidy
 * whitespace so the copy reads cleanly in a card.
 */
export function cleanSection(paragraphs?: string[], maxChars = 900): string | null {
  if (!paragraphs || paragraphs.length === 0) return null

  const joined = paragraphs.join(' ').replace(/\s+/g, ' ').trim()
  if (!joined) return null

  const withoutHeader = joined.replace(
    /^(WARNINGS?|DOSAGE AND ADMINISTRATION|ADVERSE REACTIONS|DRUG INTERACTIONS|CONTRAINDICATIONS|PURPOSE|INDICATIONS AND USAGE|BOXED WARNING|OVERDOSAGE)[:.\s-]*/i,
    ''
  )

  const text = withoutHeader.trim() || joined
  if (text.length <= maxChars) return text
  return text.slice(0, maxChars).replace(/\s+\S*$/, '') + '…'
}

export function formatList(items?: string[]): string[] {
  if (!items) return []
  return items.map((s) => s.trim()).filter(Boolean)
}

export function titleCase(s: string): string {
  return s
    .toLowerCase()
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ')
}

export function formatDate(raw?: string): string | null {
  if (!raw || raw.length < 8) return null
  const year = raw.slice(0, 4)
  const month = raw.slice(4, 6)
  const day = raw.slice(6, 8)
  const date = new Date(`${year}-${month}-${day}T00:00:00`)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
