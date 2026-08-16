import { FormEvent, useEffect, useRef, useState } from 'react'
import { suggestBrandNames } from '../api/openfda'
import { useDebounce } from '../hooks/useDebounce'

interface SearchBarProps {
  onSearch: (term: string) => void
  isLoading: boolean
}

const EXAMPLES = ['Ibuprofen', 'Amoxicillin', 'Lisinopril', 'Metformin', 'Atorvastatin']

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [value, setValue] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [focused, setFocused] = useState(false)
  const debouncedValue = useDebounce(value, 300)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    if (debouncedValue.trim().length >= 2) {
      suggestBrandNames(debouncedValue.trim()).then((results) => {
        if (!cancelled) setSuggestions(results)
      })
    } else {
      setSuggestions([])
    }
    return () => {
      cancelled = true
    }
  }, [debouncedValue])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function submit(term: string) {
    const trimmed = term.trim()
    if (!trimmed) return
    setShowSuggestions(false)
    setActiveIndex(-1)
    onSearch(trimmed)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    submit(value)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!showSuggestions || suggestions.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % suggestions.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      const picked = suggestions[activeIndex]
      setValue(picked)
      submit(picked)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" aria-label="Search FDA drug labels">
        <div
          className={`flex items-center gap-2 rounded-full border bg-surface dark:bg-nightSurface pl-5 pr-2 py-2 transition-all duration-200 ${
            focused
              ? 'border-brand-500 shadow-glow'
              : 'border-line dark:border-lineDark shadow-card'
          }`}
        >
          <svg
            className={`h-5 w-5 shrink-0 transition-colors ${
              focused ? 'text-brand-500' : 'text-ink/35 dark:text-white/35'
            }`}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.35-4.35"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <label htmlFor="drug-search" className="sr-only">
            Drug or medicine name
          </label>
          <input
            id="drug-search"
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setShowSuggestions(true)
              setActiveIndex(-1)
            }}
            onFocus={() => {
              setFocused(true)
              setShowSuggestions(true)
            }}
            onBlur={() => setFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about a medicine — brand or generic name…"
            autoComplete="off"
            role="combobox"
            aria-expanded={showSuggestions && suggestions.length > 0}
            aria-controls="search-suggestions"
            aria-autocomplete="list"
            className="flex-1 min-w-0 bg-transparent py-2.5 text-[15px] font-body text-ink dark:text-white placeholder:text-ink/35 dark:placeholder:text-white/30 outline-none"
          />

          <button
            type="submit"
            disabled={isLoading || !value.trim()}
            aria-label="Search"
            className="flex shrink-0 items-center justify-center h-10 w-10 rounded-full bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul
          id="search-suggestions"
          role="listbox"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-line dark:border-lineDark bg-surface dark:bg-nightSurface shadow-popover"
        >
          {suggestions.map((s, i) => (
            <li key={s} role="option" aria-selected={i === activeIndex}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setValue(s)
                  submit(s)
                }}
                className={`flex w-full items-center gap-3 px-5 py-3 text-left font-body text-sm transition-colors ${
                  i === activeIndex
                    ? 'bg-brand-50 dark:bg-brand-900 text-brand-700 dark:text-brand-200'
                    : 'text-ink dark:text-white/85 hover:bg-paper dark:hover:bg-night'
                }`}
              >
                <svg className="h-3.5 w-3.5 shrink-0 text-ink/30 dark:text-white/30" viewBox="0 0 24 24" fill="none">
                  <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-body text-ink/45 dark:text-white/40">
        <span>Try</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => {
              setValue(ex)
              submit(ex)
            }}
            className="rounded-full border border-line dark:border-lineDark px-2.5 py-1 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  )
}
