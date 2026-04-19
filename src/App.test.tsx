/// <reference types="@testing-library/jest-dom" />

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the product title and subtitle', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: '像素草稿工具' })).toBeInTheDocument()
    expect(screen.getByText('快速起稿，直接修改，自动保存')).toBeInTheDocument()
  })
})
