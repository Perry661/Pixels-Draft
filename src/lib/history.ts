import { HISTORY_LIMIT } from '../constants'
import type { DraftDocument } from '../types/draft'
import { cloneDraft } from './draft'

export type HistoryState = {
  past: DraftDocument[]
  present: DraftDocument
  future: DraftDocument[]
}

export function createHistoryState(initial: DraftDocument): HistoryState {
  return { past: [], present: cloneDraft(initial), future: [] }
}

export function pushHistory(state: HistoryState, next: DraftDocument): HistoryState {
  const past = [...state.past, cloneDraft(state.present)].slice(-HISTORY_LIMIT)
  return { past, present: cloneDraft(next), future: [] }
}

export function undoHistory(state: HistoryState): HistoryState {
  const previous = state.past.at(-1)

  if (!previous) {
    return state
  }

  return {
    past: state.past.slice(0, -1),
    present: cloneDraft(previous),
    future: [cloneDraft(state.present), ...state.future],
  }
}

export function redoHistory(state: HistoryState): HistoryState {
  const next = state.future[0]

  if (!next) {
    return state
  }

  return {
    past: [...state.past, cloneDraft(state.present)].slice(-HISTORY_LIMIT),
    present: cloneDraft(next),
    future: state.future.slice(1),
  }
}
