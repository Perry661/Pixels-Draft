import { useRef, useState } from 'react'
import { DEFAULT_COLOR } from '../constants'
import { createBlankDraft, erasePixel, paintPixel, pickPixel } from '../lib/draft'
import { fillPixels } from '../lib/fill'
import { createHistoryState, pushHistory, redoHistory, undoHistory } from '../lib/history'
import type { DraftDocument } from '../types/draft'

export type EditorTool = 'paint' | 'erase' | 'pick' | 'fill'

function withActiveColor(draft: DraftDocument, color: string): DraftDocument {
  return {
    ...draft,
    activeColor: color,
  }
}

export function useDraftEditor() {
  const [tool, setTool] = useState<EditorTool>('paint')
  const [color, setColorState] = useState(DEFAULT_COLOR)
  const colorRef = useRef(DEFAULT_COLOR)
  const [history, setHistory] = useState(() => createHistoryState(createBlankDraft(32, 32)))

  const commit = (nextDraft: DraftDocument, nextColor = colorRef.current) => {
    setHistory((current) => pushHistory(current, withActiveColor(nextDraft, nextColor)))
  }

  const setColor = (nextColor: string) => {
    colorRef.current = nextColor
    setColorState(nextColor)
    setHistory((current) => ({
      ...current,
      present: withActiveColor(current.present, nextColor),
    }))
  }

  return {
    draft: history.present,
    tool,
    setTool,
    setColor,
    replaceDraft: (draft: DraftDocument) => setHistory(createHistoryState(draft)),
    undo: () => setHistory((current) => undoHistory(current)),
    redo: () => setHistory((current) => redoHistory(current)),
    applyPaint: (x: number, y: number) => commit(paintPixel(history.present, x, y, colorRef.current)),
    applyErase: (x: number, y: number) => commit(erasePixel(history.present, x, y)),
    applyPick: (x: number, y: number) => setColor(pickPixel(history.present, x, y)),
    applyFill: (x: number, y: number) => commit(fillPixels(history.present, x, y, colorRef.current)),
  }
}
