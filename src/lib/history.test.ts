import { describe, expect, it } from 'vitest'
import { createBlankDraft } from './draft'
import { createHistoryState, pushHistory, undoHistory, redoHistory } from './history'

describe('history helpers', () => {
  it('undoes and redoes draft snapshots', () => {
    const initial = createBlankDraft(16, 16)
    const changed = {
      ...initial,
      pixels: initial.pixels.map((row, rowIndex) =>
        row.map((pixel, colIndex) => (rowIndex === 0 && colIndex === 0 ? '#ff0000' : pixel)),
      ),
    }

    const state = pushHistory(createHistoryState(initial), changed)
    const undone = undoHistory(state)
    const redone = redoHistory(undone)

    expect(undone.present.pixels[0][0]).toBe('transparent')
    expect(redone.present.pixels[0][0]).toBe('#ff0000')
  })
})
