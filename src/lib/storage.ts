import { STORAGE_KEY } from '../constants'
import type { DraftDocument } from '../types/draft'

export function saveDraft(draft: DraftDocument) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
}

export function loadDraft(): DraftDocument | null {
  const raw = localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as DraftDocument
  } catch {
    return null
  }
}
