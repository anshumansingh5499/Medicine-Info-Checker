import { FormEvent, useState } from 'react'
import { fetchSingleLabel } from '../api/openfda'
import type { DrugLabelResult } from '../types/openfda'
import { titleCase } from '../lib/format'

interface InteractionCheckerProps {
  currentLabel: DrugLabelResult
  currentName: string
}

type CheckState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'not-found'; term: string }
  | { status: 'done'; otherName: string; mentioned: boolean; direction: 'a' | 'b' | 'both' | 'none' }

function textOf(label: DrugLabelResult): string {
  return [
    ...(label.drug_interactions ?? []),
    ...(label.warnings ?? []),
    ...(label.warnings_and_cautions ?? []),
    ...(label.contraindications ?? []),
  ]
    .join(' ')
    .toLowerCase()
}

function nameOf(label: DrugLabelResult): string[] {
  const meta = label.openfda ?? {}
  return [...(meta.brand_name ?? []), ...(meta.generic_name ?? []), ...(meta.substance_name ?? [])].map((s) =>
    s.toLowerCase()
  )
}

export default function InteractionChecker({ currentLabel, currentName }: InteractionCheckerProps) {
  const [query, setQuery] = useState('')
  const [state, setState] = useState<CheckState>({ status: 'idle' })

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const term = query.trim()
    if (!term) return
    setState({ status: 'loading' })

    const other = await fetchSingleLabel(term)
    if (!other) {
      setState({ status: 'not-found', term })
      return
    }

    const otherName = other.openfda?.brand_name?.[0] ?? other.openfda?.generic_name?.[0] ?? term
    const otherNames = nameOf(other)
    const currentNames = nameOf(currentLabel)

    const aMentionsB = otherNames.some((n) => n.length > 2 && textOf(currentLabel).includes(n))
    const bMentionsA = currentNames.some((n) => n.length > 2 && textOf(other).includes(n))

    let direction: 'a' | 'b' | 'both' | 'none' = 'none'
    if (aMentionsB && bMentionsA) direction = 'both'
    else if (aMentionsB) direction = 'a'
    else if (bMentionsA) direction = 'b'

    setState({
      status: 'done',
      otherName,
      mentioned: aMentionsB || bMentionsA,
      direction,
    })
  }

  return (
    <div className="rounded-2xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface p-4 sm:p-5">
      <div className="flex items-center gap-2">
        <svg className="h-4 w-4 text-brand-500" viewBox="0 0 24 24" fill="none">
          <path d="M8 3v4M16 3v4M4 9h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="font-display text-[15px] font-medium text-ink dark:text-white">
          Check against another medicine
        </p>
      </div>
      <p className="mt-1 text-xs text-ink/50 dark:text-white/40">
        Cross-references FDA label text for {titleCase(currentName)} with another drug's label.
      </p>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. warfarin, aspirin…"
          className="flex-1 min-w-0 rounded-full border border-line dark:border-lineDark bg-paper dark:bg-night px-4 py-2 text-sm text-ink dark:text-white placeholder:text-ink/35 dark:placeholder:text-white/30 outline-none focus:border-brand-500"
        />
        <button
          type="submit"
          disabled={!query.trim() || state.status === 'loading'}
          className="shrink-0 rounded-full bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 disabled:opacity-40 transition-colors"
        >
          {state.status === 'loading' ? 'Checking…' : 'Check'}
        </button>
      </form>

      {state.status === 'not-found' && (
        <p className="mt-3 text-sm text-ink/50 dark:text-white/40">
          No FDA label found for "{state.term}".
        </p>
      )}

      {state.status === 'done' && (
        <div
          className={`mt-3 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
            state.mentioned
              ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300'
              : 'border-mint-400 bg-mint-100 dark:bg-mint-500/10 text-mint-600 dark:text-mint-300'
          }`}
        >
          {state.mentioned ? (
            <>
              <strong className="font-medium">Possible interaction flagged.</strong>{' '}
              {titleCase(state.direction === 'b' ? currentName : state.otherName)}'s label text
              mentions {titleCase(state.direction === 'b' ? state.otherName : currentName)} in its
              warnings or interactions section. Confirm with a pharmacist before combining these.
            </>
          ) : (
            <>
              <strong className="font-medium">Nothing flagged.</strong> Neither label explicitly
              names the other in its interactions or warnings text. This isn't exhaustive — always
              confirm with a doctor or pharmacist.
            </>
          )}
        </div>
      )}
    </div>
  )
}
