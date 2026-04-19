/// <reference types="@testing-library/jest-dom" />

import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { STORAGE_KEY } from './constants'
import { createBlankDraft, paintPixel } from './lib/draft'
import type { DraftDocument } from './types/draft'

let cloudflareDraft: DraftDocument | null = null
let cloudflareReferenceDraft: DraftDocument | null = null
let cloudflareError: Error | null = null

vi.mock('./lib/cloudflare-generator', () => ({
  generateCloudflareDraft: vi.fn(async () => {
    if (cloudflareError) {
      throw cloudflareError
    }

    return cloudflareDraft
  }),
  generateCloudflareReferenceDraft: vi.fn(async () => {
    if (cloudflareError) {
      throw cloudflareError
    }

    return cloudflareReferenceDraft
  }),
}))

vi.mock('./lib/pixelate', async () => {
  const actual = await vi.importActual<typeof import('./lib/pixelate')>('./lib/pixelate')

  return {
    ...actual,
    readImageFileToImageData: vi.fn(async (file: File, width: number, height: number) => {
      const imageData = {
        width,
        height,
        data: new Uint8ClampedArray(width * height * 4),
      } as ImageData

      imageData.data[0] = 90
      imageData.data[1] = 140
      imageData.data[2] = 255
      imageData.data[3] = 255

      return imageData
    }),
  }
})

beforeEach(() => {
  localStorage.clear()
  cloudflareDraft = null
  cloudflareReferenceDraft = null
  cloudflareError = null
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

  it('generates a prompt-based draft at the selected size', async () => {
    render(<App />)

    fireEvent.change(screen.getByLabelText('提示词输入'), {
      target: { value: '蓝色小机器人头像' },
    })
    fireEvent.click(screen.getByRole('button', { name: '16x16' }))
    fireEvent.click(screen.getByRole('button', { name: '生成草稿' }))

    expect(await screen.findByText('已使用本地规则生成')).toBeInTheDocument()
    expect(screen.getByText('画布尺寸：16x16')).toBeInTheDocument()
    expect(screen.getByText('已着色像素：20')).toBeInTheDocument()
  })

  it('prefers a Cloudflare-generated draft when the proxy responds successfully', async () => {
    let draft = createBlankDraft(16, 16, 'image')
    draft = paintPixel(draft, 1, 1, '#D4A63A')
    cloudflareDraft = draft

    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: '16x16' }))
    fireEvent.click(screen.getByRole('button', { name: '生成草稿' }))

    expect(await screen.findByText('Cloudflare 草稿已生成')).toBeInTheDocument()
    expect(screen.getByText('已着色像素：1')).toBeInTheDocument()
  })

  it('falls back to local rules when the Cloudflare path errors', async () => {
    cloudflareError = new Error('proxy failed')

    render(<App />)

    fireEvent.change(screen.getByLabelText('提示词输入'), {
      target: { value: '金色飞鸟' },
    })
    fireEvent.click(screen.getByRole('button', { name: '16x16' }))
    fireEvent.click(screen.getByRole('button', { name: '生成草稿' }))

    expect(await screen.findByText('Cloudflare 生成失败，已回退本地草稿')).toBeInTheDocument()
    expect(screen.getByText('已着色像素：17')).toBeInTheDocument()
  })

  it('prefers a Cloudflare reference draft when uploading an image', async () => {
    let draft = createBlankDraft(32, 32, 'image')
    draft = paintPixel(draft, 2, 2, '#5B8CFF')
    cloudflareReferenceDraft = draft

    render(<App />)

    const file = new File(['fake'], 'reference.png', { type: 'image/png' })
    fireEvent.change(screen.getByLabelText('上传参考图'), {
      target: { files: [file] },
    })

    expect(await screen.findByText('Cloudflare 参考图草稿已生成')).toBeInTheDocument()
    expect(screen.getByText('已着色像素：1')).toBeInTheDocument()
  })

  it('falls back to local pixelation when Cloudflare reference generation fails', async () => {
    cloudflareError = new Error('proxy failed')

    render(<App />)

    const file = new File(['fake'], 'reference.png', { type: 'image/png' })
    fireEvent.change(screen.getByLabelText('上传参考图'), {
      target: { files: [file] },
    })

    expect(await screen.findByText('参考图已转为本地像素草稿')).toBeInTheDocument()
  })
})
