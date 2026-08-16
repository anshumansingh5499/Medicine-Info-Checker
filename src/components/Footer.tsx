export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-lineDark py-8">
      <div className="mx-auto max-w-3xl space-y-3 px-5 sm:px-6">
        <p className="font-body text-xs leading-relaxed text-ink/50 dark:text-white/40">
          <strong className="text-ink/70 dark:text-white/60">Not medical advice.</strong> Dosage
          displays label data from the FDA's openFDA API as submitted by manufacturers, plus
          lightweight text cross-checks for the symptom and interaction tools. None of this is a
          substitute for professional medical guidance — always consult a doctor or pharmacist
          about your specific situation before starting, stopping, or combining any medication.
        </p>
        <p className="font-body text-xs text-ink/40 dark:text-white/30">
          Data via{' '}
          <a
            href="https://open.fda.gov"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-ink/20 dark:decoration-white/20 underline-offset-2 hover:text-ink/60 dark:hover:text-white/55"
          >
            openFDA
          </a>
          , a public API from the U.S. Food & Drug Administration.
        </p>
      </div>
    </footer>
  )
}
