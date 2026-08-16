import type { DrugLabelResult } from '../types/openfda'
import { cleanSection, formatList, titleCase, formatDate } from '../lib/format'
import LabelSection from './LabelSection'
import InteractionChecker from './InteractionChecker'

interface LabelCardProps {
  label: DrugLabelResult
  isSaved: boolean
  onToggleSave: () => void
  isComparing: boolean
  onToggleCompare: () => void
  compareDisabled: boolean
}

export default function LabelCard({
  label,
  isSaved,
  onToggleSave,
  isComparing,
  onToggleCompare,
  compareDisabled,
}: LabelCardProps) {
  const meta = label.openfda ?? {}
  const brand = meta.brand_name?.[0]
  const generic = meta.generic_name?.[0]
  const manufacturer = meta.manufacturer_name?.[0]
  const route = meta.route?.[0]
  const displayName = brand ?? generic ?? 'Unnamed product'

  const purpose = cleanSection(label.purpose ?? label.indications_and_usage)
  const dosage = cleanSection(label.dosage_and_administration)
  const boxedWarning = cleanSection(label.boxed_warning)
  const warnings = cleanSection(label.warnings ?? label.warnings_and_cautions)
  const interactions = cleanSection(label.drug_interactions)
  const adverse = cleanSection(label.adverse_reactions)
  const contraindications = cleanSection(label.contraindications ?? label.do_not_use)
  const overdose = cleanSection(label.overdosage)
  const pregnancy = cleanSection(label.pregnancy_or_breast_feeding)
  const activeIngredients = formatList(label.active_ingredient)
  const askDoctor = cleanSection(label.ask_doctor ?? label.ask_doctor_or_pharmacist)
  const storage = cleanSection(label.storage_and_handling)
  const effectiveDate = formatDate(label.effective_time?.[0])

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line dark:border-lineDark px-6 py-6 sm:px-7">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-900 text-brand-600 dark:text-brand-300">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6.5 3.5h11a1 1 0 0 1 1 1v4.15c0 .5.2.97.55 1.32l3.2 3.2a2.5 2.5 0 0 1 .75 1.78V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4.05a2.5 2.5 0 0 1 .75-1.78l3.2-3.2c.35-.35.55-.82.55-1.32V4.5a1 1 0 0 1 1-1Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40 dark:text-white/35">
                {meta.product_type?.[0] ?? 'Drug label'} · openFDA
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-[28px] font-medium text-ink dark:text-white leading-tight">
                {titleCase(displayName)}
              </h2>
              {generic && brand && generic.toLowerCase() !== brand.toLowerCase() && (
                <p className="mt-1 font-body text-sm text-ink/50 dark:text-white/45">
                  Generic: {titleCase(generic)}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-body text-xs text-ink/45 dark:text-white/40">
                {manufacturer && <span>{titleCase(manufacturer)}</span>}
                {route && <span>{titleCase(route)}</span>}
                {effectiveDate && <span>Labeled {effectiveDate}</span>}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleCompare}
              disabled={compareDisabled && !isComparing}
              aria-pressed={isComparing}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-body text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                isComparing
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900 text-brand-700 dark:text-brand-200'
                  : 'border-line dark:border-lineDark text-ink/60 dark:text-white/55 hover:border-brand-400'
              }`}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                <path d="M4 4v16h16M8 15l3-4 3 3 5-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {isComparing ? 'Comparing' : 'Compare'}
            </button>
            <button
              type="button"
              onClick={onToggleSave}
              aria-pressed={isSaved}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-body text-sm font-medium transition-colors ${
                isSaved
                  ? 'border-mint-500 bg-mint-100 dark:bg-mint-500/10 text-mint-600 dark:text-mint-400'
                  : 'border-line dark:border-lineDark text-ink/60 dark:text-white/55 hover:border-brand-400'
              }`}
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill={isSaved ? 'currentColor' : 'none'}>
                <path d="M5 3.5A1.5 1.5 0 0 1 6.5 2h7A1.5 1.5 0 0 1 15 3.5v13.4a.6.6 0 0 1-.93.5L10 14.2l-4.07 3.2a.6.6 0 0 1-.93-.5V3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        {boxedWarning && (
          <div className="border-b-2 border-alert-400 bg-alert-50 dark:bg-alert-500/10 px-6 py-5 sm:px-7">
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-alert-600 dark:text-alert-400">
              Boxed warning
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/85 dark:text-white/80">{boxedWarning}</p>
          </div>
        )}

        <div className="space-y-3 p-5 sm:p-6">
          {purpose && (
            <LabelSection title="What it's for" defaultOpen tone="default">
              <p>{purpose}</p>
            </LabelSection>
          )}

          {dosage && (
            <LabelSection title="Dosage & administration" defaultOpen tone="default">
              <p>{dosage}</p>
            </LabelSection>
          )}

          {contraindications && (
            <LabelSection title="Do not use if…" tone="danger">
              <p>{contraindications}</p>
            </LabelSection>
          )}

          {warnings && (
            <LabelSection title="Warnings" tone="warning">
              <p>{warnings}</p>
            </LabelSection>
          )}

          {interactions && (
            <LabelSection title="Drug interactions" tone="warning">
              <p>{interactions}</p>
            </LabelSection>
          )}

          {adverse && (
            <LabelSection title="Possible side effects" tone="default">
              <p>{adverse}</p>
            </LabelSection>
          )}

          {overdose && (
            <LabelSection title="In case of overdose" tone="danger">
              <p>{overdose}</p>
            </LabelSection>
          )}

          {pregnancy && (
            <LabelSection title="Pregnancy & breastfeeding" tone="default">
              <p>{pregnancy}</p>
            </LabelSection>
          )}

          {askDoctor && (
            <LabelSection title="Ask a doctor or pharmacist before use if…" tone="default">
              <p>{askDoctor}</p>
            </LabelSection>
          )}

          {activeIngredients.length > 0 && (
            <LabelSection title="Active ingredients" tone="default">
              <ul className="list-disc space-y-1 pl-4">
                {activeIngredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </LabelSection>
          )}

          {storage && (
            <LabelSection title="Storage & handling" tone="default">
              <p>{storage}</p>
            </LabelSection>
          )}
        </div>
      </div>

      <InteractionChecker currentLabel={label} currentName={displayName} />
    </div>
  )
}
