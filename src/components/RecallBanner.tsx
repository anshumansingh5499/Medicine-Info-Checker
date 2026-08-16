import type { EnforcementResult } from '../types/openfda'
import { formatDate, titleCase } from '../lib/format'

export default function RecallBanner({ recalls }: { recalls: EnforcementResult[] }) {
  if (recalls.length === 0) return null

  return (
    <div
      role="alert"
      className="rounded-2xl border-2 border-alert-400 bg-alert-50 dark:bg-alert-500/10 px-5 py-4 sm:px-6 sm:py-5"
    >
      <div className="flex items-start gap-3">
        <svg className="mt-0.5 h-5 w-5 shrink-0 text-alert-600 dark:text-alert-400" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="flex-1 space-y-3">
          <p className="font-display text-base font-semibold text-alert-600 dark:text-alert-400">
            {recalls.length === 1 ? 'Active FDA recall found' : `${recalls.length} FDA recalls found`}
          </p>
          <ul className="space-y-3">
            {recalls.map((r) => (
              <li key={r.recall_number} className="text-sm leading-relaxed text-ink/80 dark:text-white/75">
                <div className="flex flex-wrap items-center gap-2 font-body font-medium text-ink dark:text-white">
                  <span>{titleCase(r.recalling_firm)}</span>
                  <span className="rounded-full bg-alert-400/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-alert-600 dark:text-alert-400">
                    Class {r.classification}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wide text-ink/40 dark:text-white/35">
                    {r.status}
                  </span>
                </div>
                <p className="mt-1">{r.reason_for_recall}</p>
                {formatDate(r.recall_initiation_date) && (
                  <p className="mt-1 text-xs text-ink/45 dark:text-white/35">
                    Initiated {formatDate(r.recall_initiation_date)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
