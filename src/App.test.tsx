/// <reference types="@testing-library/jest-dom" />

import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { STORAGE_KEY } from './constants'

beforeEach(() => {
  localStorage.clear()
})

describe('App workspace', () => {
  it('renders the generator controls, toolbar, and export action', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: '生成草稿' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '画笔' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '导出 PNG' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '缩小' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '放大' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '网格 开' })).toBeInTheDocument()
  })

  it('shows a restore prompt when saved draft data exists', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        width: 16,
        height: 16,
        pixels: Array.from({ length: 16 }, () => Array.from({ length: 16 }, () => 'transparent')),
        palette: [],
        activeColor: '#000000',
        updatedAt: new Date().toISOString(),
        source: 'blank',
      }),
    )

    render(<App />)

    expect(screen.getByText('检测到上次草稿，是否恢复？')).toBeInTheDocument()
  })

  it('writes the current draft to local storage when manually saved', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: '手动保存' }))

    const saved = localStorage.getItem(STORAGE_KEY)
    expect(saved).not.toBeNull()
    expect(saved).toContain('"width":32')
    expect(saved).toContain('"height":32')
  })

  it('generates a prompt-based draft at the selected size', () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText('提示词输入'), {
      target: { value: '蓝色小机器人头像' },
    })
    fireEvent.click(screen.getByRole('button', { name: '16x16' }))
    fireEvent.click(screen.getByRole('button', { name: '生成草稿' }))

    expect(screen.getByText('画布尺寸：16x16')).toBeInTheDocument()
    expect(screen.getByText('已着色像素：4')).toBeInTheDocument()
  })
})
