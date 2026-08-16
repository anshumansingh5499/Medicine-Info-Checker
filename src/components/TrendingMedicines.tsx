interface TrendingMedicinesProps {
  onPick: (name: string) => void
}

const TRENDING = [
  { name: 'Ibuprofen', tag: 'Pain & fever' },
  { name: 'Amoxicillin', tag: 'Antibiotic' },
  { name: 'Loratadine', tag: 'Allergies' },
  { name: 'Omeprazole', tag: 'Heartburn' },
  { name: 'Metformin', tag: 'Diabetes' },
  { name: 'Atorvastatin', tag: 'Cholesterol' },
]

export default function TrendingMedicines({ onPick }: TrendingMedicinesProps) {
  return (
    <div>
      <p className="font-body text-[13px] font-medium text-ink/50 dark:text-white/45 mb-3">
        Commonly searched
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {TRENDING.map((m) => (
          <button
            key={m.name}
            type="button"
            onClick={() => onPick(m.name)}
            className="flex flex-col items-start gap-0.5 rounded-xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface px-3.5 py-3 text-left hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900 transition-colors group"
          >
            <span className="font-body text-sm font-medium text-ink dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-300">
              {m.name}
            </span>
            <span className="text-[11px] text-ink/40 dark:text-white/35">{m.tag}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
