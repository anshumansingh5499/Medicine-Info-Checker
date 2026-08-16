import { useState } from 'react'

interface LabelSectionProps {
  title: string
  tone?: 'default' | 'warning' | 'danger'
  defaultOpen?: boolean
  children: React.ReactNode
}

const TONE_STYLES: Record<NonNullable<LabelSectionProps['tone']>, string> = {
  default: 'border-line dark:border-lineDark',
  warning: 'border-amber-400 bg-amber-50/60 dark:bg-amber-500/10',
  danger: 'border-alert-400 bg-alert-50/60 dark:bg-alert-500/10',
}

const TONE_TEXT: Record<NonNullable<LabelSectionProps['tone']>, string> = {
  default: 'text-ink dark:text-white',
  warning: 'text-amber-600 dark:text-amber-400',
  danger: 'text-alert-600 dark:text-alert-400',
}

export default function LabelSection({
  title,
  tone = 'default',
  defaultOpen = false,
  children,
}: LabelSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={`rounded-xl border ${TONE_STYLES[tone]} overflow-hidden`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
      >
        <span className={`font-display font-medium text-[15px] sm:text-base ${TONE_TEXT[tone]}`}>
          {title}
        </span>
        <svg
          className={`h-4 w-4 shrink-0 text-ink/40 dark:text-white/35 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          viewBox="0 0 20 20"
          fill="none"
        >
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="px-4 pb-4 pt-0 font-body text-[14.5px] leading-relaxed text-ink/80 dark:text-white/70">
          {children}
        </div>
      )}
    </div>
  )
}
