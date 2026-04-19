import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useDraftEditor } from './useDraftEditor'

describe('useDraftEditor', () => {
  it('switches tools, colors, and updates pixels through editor actions', () => {
    const { result } = renderHook(() => useDraftEditor())

    act(() => {
      result.current.setTool('paint')
      result.current.setColor('#ff0000')
      result.current.applyPaint(0, 0)
    })

    expect(result.current.tool).toBe('paint')
    expect(result.current.draft.activeColor).toBe('#ff0000')
    expect(result.current.draft.pixels[0][0]).toBe('#ff0000')
  })
})
