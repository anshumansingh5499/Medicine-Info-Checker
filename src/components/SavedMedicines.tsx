import type { SavedMedicine } from '../hooks/useSavedMedicines'

interface SavedMedicinesProps {
  saved: SavedMedicine[]
  onSelect: (name: string) => void
  onRemove: (id: string) => void
}

export default function SavedMedicines({ saved, onSelect, onRemove }: SavedMedicinesProps) {
  if (saved.length === 0) return null

  return (
    <div className="rounded-xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface px-4 py-3.5 sm:px-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40 dark:text-white/35">
        Saved ({saved.length})
      </p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {saved.map((m) => (
          <li key={m.id} className="group flex items-center overflow-hidden rounded-full border border-line dark:border-lineDark bg-paper dark:bg-night">
            <button
              type="button"
              onClick={() => onSelect(m.name)}
              className="px-3 py-1.5 font-body text-sm text-ink dark:text-white/85 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
            >
              {m.name}
            </button>
            <button
              type="button"
              onClick={() => onRemove(m.id)}
              aria-label={`Remove ${m.name} from saved`}
              className="px-2 py-1.5 text-ink/30 dark:text-white/25 hover:text-alert-600 transition-colors"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
                <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
