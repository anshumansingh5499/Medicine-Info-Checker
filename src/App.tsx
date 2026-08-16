import { useCallback, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import LabelCard from './components/LabelCard'
import RecallBanner from './components/RecallBanner'
import SavedMedicines from './components/SavedMedicines'
import SymptomExplorer from './components/SymptomExplorer'
import TrendingMedicines from './components/TrendingMedicines'
import CompareView from './components/CompareView'
import { LoadingState, ErrorState } from './components/States'
import { searchDrugLabel, searchRecalls, OpenFdaNotFoundError } from './api/openfda'
import { useSavedMedicines } from './hooks/useSavedMedicines'
import { useTheme } from './hooks/useTheme'
import type { DrugLabelResult, EnforcementResult } from './types/openfda'

type ViewState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; label: DrugLabelResult; recalls: EnforcementResult[] }

const MAX_COMPARE = 2

export default function App() {
  const [view, setView] = useState<ViewState>({ status: 'idle' })
  const [lastQuery, setLastQuery] = useState('')
  const [compareList, setCompareList] = useState<DrugLabelResult[]>([])
  const { saved, save, remove, isSaved } = useSavedMedicines()
  const { theme, toggle: toggleTheme } = useTheme()

  const runSearch = useCallback(async (term: string) => {
    setLastQuery(term)
    setView({ status: 'loading' })
    try {
      const results = await searchDrugLabel(term)
      const label = results[0]
      const productName =
        label.openfda?.brand_name?.[0] ?? label.openfda?.generic_name?.[0] ?? term
      const recalls = await searchRecalls(productName).catch(() => [])
      setView({ status: 'success', label, recalls })
    } catch (err) {
      if (err instanceof OpenFdaNotFoundError) {
        setView({
          status: 'error',
          message: `We couldn't find an FDA label matching "${term}". Try the generic name, or check the spelling.`,
        })
      } else {
        setView({
          status: 'error',
          message: err instanceof Error ? err.message : 'Something went wrong. Please try again.',
        })
      }
    }
  }, [])

  const currentLabelId = view.status === 'success' ? view.label.id : null
  const currentName =
    view.status === 'success'
      ? view.label.openfda?.brand_name?.[0] ?? view.label.openfda?.generic_name?.[0] ?? lastQuery
      : lastQuery

  const isComparing = currentLabelId ? compareList.some((c) => c.id === currentLabelId) : false
  const compareDisabled = compareList.length >= MAX_COMPARE

  function toggleCompare() {
    if (view.status !== 'success') return
    setCompareList((prev) => {
      if (prev.some((c) => c.id === view.label.id)) {
        return prev.filter((c) => c.id !== view.label.id)
      }
      if (prev.length >= MAX_COMPARE) return prev
      return [...prev, view.label]
    })
  }

  function removeFromCompare(id: string) {
    setCompareList((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper dark:bg-night">
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-6 sm:py-10">
        <div className="space-y-6">
          <SearchBar onSearch={runSearch} isLoading={view.status === 'loading'} />

          <SavedMedicines saved={saved} onSelect={runSearch} onRemove={remove} />

          {compareList.length > 0 && (
            <CompareView
              items={compareList}
              onRemove={removeFromCompare}
              onClose={() => setCompareList([])}
            />
          )}

          {view.status === 'idle' && (
            <div className="space-y-8">
              <SymptomExplorer onPick={runSearch} />
              <TrendingMedicines onPick={runSearch} />
            </div>
          )}

          {view.status !== 'idle' && (
            <div className="pt-1">
              {view.status === 'loading' && <LoadingState />}
              {view.status === 'error' && (
                <ErrorState message={view.message} onRetry={() => runSearch(lastQuery)} />
              )}
              {view.status === 'success' && (
                <div className="space-y-5">
                  <RecallBanner recalls={view.recalls} />
                  <LabelCard
                    label={view.label}
                    isSaved={currentLabelId ? isSaved(currentLabelId) : false}
                    onToggleSave={() => {
                      if (!currentLabelId) return
                      if (isSaved(currentLabelId)) {
                        remove(currentLabelId)
                      } else {
                        save(currentLabelId, currentName)
                      }
                    }}
                    isComparing={isComparing}
                    onToggleCompare={toggleCompare}
                    compareDisabled={compareDisabled}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
