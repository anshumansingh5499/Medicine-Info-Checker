import type { DrugLabelResult } from '../types/openfda'
import { cleanSection, titleCase } from '../lib/format'

interface CompareViewProps {
  items: DrugLabelResult[]
  onRemove: (id: string) => void
  onClose: () => void
}

const ROWS: { label: string; get: (l: DrugLabelResult) => string | null }[] = [
  { label: 'Purpose', get: (l) => cleanSection(l.purpose ?? l.indications_and_usage, 220) },
  { label: 'Dosage', get: (l) => cleanSection(l.dosage_and_administration, 220) },
  { label: 'Warnings', get: (l) => cleanSection(l.warnings ?? l.warnings_and_cautions, 220) },
  { label: 'Interactions', get: (l) => cleanSection(l.drug_interactions, 220) },
  { label: 'Side effects', get: (l) => cleanSection(l.adverse_reactions, 220) },
]

export default function CompareView({ items, onRemove, onClose }: CompareViewProps) {
  if (items.length === 0) return null

  return (
    <div className="rounded-2xl border-2 border-brand-500 bg-surface dark:bg-nightSurface overflow-hidden">
      <div className="flex items-center justify-between border-b border-line dark:border-lineDark bg-brand-50 dark:bg-brand-900 px-5 py-3">
        <p className="font-display text-[15px] font-medium text-brand-700 dark:text-brand-200">
          Comparing {items.length} medicine{items.length > 1 ? 's' : ''}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-medium text-brand-600 dark:text-brand-300 hover:underline"
        >
          Close
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="w-28 sm:w-32 shrink-0 px-4 py-3 align-top" />
              {items.map((item) => {
                const name = item.openfda?.brand_name?.[0] ?? item.openfda?.generic_name?.[0] ?? 'Unknown'
                return (
                  <th key={item.id} className="min-w-[200px] px-4 py-3 align-top border-l border-line dark:border-lineDark">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-ink dark:text-white">
                        {titleCase(name)}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${name} from comparison`}
                        className="shrink-0 text-ink/30 dark:text-white/30 hover:text-alert-500"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
                          <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label} className="border-t border-line dark:border-lineDark">
                <td className="px-4 py-3 align-top font-body text-xs font-medium uppercase tracking-wide text-ink/40 dark:text-white/35">
                  {row.label}
                </td>
                {items.map((item) => (
                  <td
                    key={item.id}
                    className="px-4 py-3 align-top border-l border-line dark:border-lineDark font-body text-[13px] leading-relaxed text-ink/75 dark:text-white/70"
                  >
                    {row.get(item) ?? <span className="text-ink/30 dark:text-white/25">Not listed</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
