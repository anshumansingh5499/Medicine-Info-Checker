import { useState } from 'react'
import { searchByIndication } from '../api/openfda'
import type { DrugLabelResult } from '../types/openfda'
import { titleCase, cleanSection } from '../lib/format'

interface SymptomExplorerProps {
  onPick: (name: string) => void
}

const SYMPTOMS = [
  { label: 'Headache', icon: 'M12 3v2m0 14v2M4.2 6.2l1.4 1.4m12.8-1.4-1.4 1.4M3 12h2m14 0h2M6.2 17.8l1.4-1.4m10.8 1.4-1.4-1.4', query: 'headache' },
  { label: 'Fever', icon: 'M9 3v9a3 3 0 1 0 6 0V3M9 3h6', query: 'fever' },
  { label: 'Allergies', icon: 'M12 3c-3 3-3 6-3 8a3 3 0 0 0 6 0c0-2 0-5-3-8ZM7 15a5 5 0 0 0 10 0', query: 'allergy' },
  { label: 'Cold & flu', icon: 'M8 12h8M8 8h8M8 16h5M5 4h14v16H5z', query: 'nasal congestion' },
  { label: 'Cough', icon: 'M9 18c0 1.5 1 3 3 3s3-1.5 3-3M6 12c0-4 2-8 6-8s6 4 6 8', query: 'cough' },
  { label: 'Heartburn', icon: 'M12 21s-7-4.5-7-10a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.5-7 10-7 10Z', query: 'heartburn' },
  { label: 'Pain relief', icon: 'M12 2v6m0 8v6M2 12h6m8 0h6', query: 'pain reliever' },
  { label: 'Sore throat', icon: 'M12 3a5 5 0 0 1 5 5v2a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5ZM8 20h8', query: 'sore throat' },
]

export default function SymptomExplorer({ onPick }: SymptomExplorerProps) {
  const [active, setActive] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<DrugLabelResult[]>([])

  async function handlePick(symptom: (typeof SYMPTOMS)[number]) {
    if (active === symptom.label) {
      setActive(null)
      setResults([])
      return
    }
    setActive(symptom.label)
    setLoading(true)
    setResults([])
    try {
      const found = await searchByIndication(symptom.query)
      setResults(found)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <p className="font-body text-[13px] font-medium text-ink/50 dark:text-white/45">
          Browse by symptom
        </p>
        <span className="rounded-full bg-mint-100 dark:bg-brand-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-mint-600 dark:text-mint-400">
          FDA-labeled uses
        </span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {SYMPTOMS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => handlePick(s)}
            className={`flex flex-col items-center gap-1.5 rounded-xl border px-1.5 py-3 transition-colors ${
              active === s.label
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900'
                : 'border-line dark:border-lineDark bg-surface dark:bg-nightSurface hover:border-brand-300'
            }`}
          >
            <svg
              className={`h-5 w-5 ${active === s.label ? 'text-brand-600 dark:text-brand-300' : 'text-ink/50 dark:text-white/45'}`}
              viewBox="0 0 24 24"
              fill="none"
            >
              <path d={s.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[10.5px] font-body font-medium text-ink/70 dark:text-white/60 text-center leading-tight">
              {s.label}
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-4 rounded-2xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface p-4">
          {loading ? (
            <div className="space-y-2.5 animate-pulse">
              <div className="h-3.5 w-2/5 rounded bg-paper dark:bg-night" />
              <div className="h-3.5 w-3/5 rounded bg-paper dark:bg-night" />
              <div className="h-3.5 w-1/3 rounded bg-paper dark:bg-night" />
            </div>
          ) : results.length === 0 ? (
            <p className="text-sm text-ink/50 dark:text-white/45">
              No OTC labels matched "{active}" in openFDA right now.
            </p>
          ) : (
            <ul className="divide-y divide-line dark:divide-lineDark">
              {results.map((r) => {
                const name = r.openfda?.brand_name?.[0] ?? r.openfda?.generic_name?.[0]
                if (!name) return null
                const purpose = cleanSection(r.purpose, 110)
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => onPick(name)}
                      className="flex w-full items-center justify-between gap-3 py-2.5 text-left group"
                    >
                      <div className="min-w-0">
                        <p className="font-body text-sm font-medium text-ink dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                          {titleCase(name)}
                        </p>
                        {purpose && (
                          <p className="text-xs text-ink/45 dark:text-white/40 truncate mt-0.5">{purpose}</p>
                        )}
                      </div>
                      <svg className="h-4 w-4 shrink-0 text-ink/25 dark:text-white/25 group-hover:text-brand-500 transition-colors" viewBox="0 0 24 24" fill="none">
                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
