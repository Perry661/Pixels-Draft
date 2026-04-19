/// <reference types="@testing-library/jest-dom" />

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App workspace', () => {
  it('renders the generator controls, toolbar, and export action', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: '生成草稿' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '画笔' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '导出 PNG' })).toBeInTheDocument()
  })
})
