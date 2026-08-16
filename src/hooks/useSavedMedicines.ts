import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'dosage.saved-medicines.v1'

export interface SavedMedicine {
  id: string
  name: string
  savedAt: string
}

export function useSavedMedicines() {
  const [saved, setSaved] = useState<SavedMedicine[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setSaved(JSON.parse(raw) as SavedMedicine[])
    } catch {
      // Corrupt or inaccessible storage — start fresh rather than crash.
      setSaved([])
    }
  }, [])

  const persist = useCallback((next: SavedMedicine[]) => {
    setSaved(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Storage full or disabled (private browsing) — fail silently.
    }
  }, [])

  const save = useCallback(
    (id: string, name: string) => {
      persist([
        { id, name, savedAt: new Date().toISOString() },
        ...saved.filter((m) => m.id !== id),
      ])
    },
    [saved, persist]
  )

  const remove = useCallback(
    (id: string) => {
      persist(saved.filter((m) => m.id !== id))
    },
    [saved, persist]
  )

  const isSaved = useCallback((id: string) => saved.some((m) => m.id === id), [saved])

  return { saved, save, remove, isSaved }
}
