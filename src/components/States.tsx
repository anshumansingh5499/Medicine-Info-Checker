export function LoadingState() {
  return (
    <div className="rounded-2xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface p-8 sm:p-10" aria-live="polite">
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-1/2 rounded bg-paper dark:bg-night" />
        <div className="h-4 w-1/3 rounded bg-paper dark:bg-night" />
        <div className="mt-6 space-y-2">
          <div className="h-3 w-full rounded bg-paper dark:bg-night" />
          <div className="h-3 w-5/6 rounded bg-paper dark:bg-night" />
          <div className="h-3 w-2/3 rounded bg-paper dark:bg-night" />
        </div>
      </div>
      <span className="sr-only">Looking up FDA label data…</span>
    </div>
  )
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="rounded-2xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface px-6 py-10 text-center sm:py-12">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-alert-50 dark:bg-alert-500/10 text-alert-600 dark:text-alert-400">
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 8v5m0 3.5h.01M12 3.5l9 15.5H3l9-15.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="mt-4 font-display text-lg font-medium text-ink dark:text-white">Nothing found</p>
      <p className="mx-auto mt-1.5 max-w-sm font-body text-sm text-ink/55 dark:text-white/45">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-full border border-line dark:border-lineDark px-4 py-2 font-body text-sm font-medium text-ink dark:text-white/80 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
        >
          Try another search
        </button>
      )}
    </div>
  )
}
