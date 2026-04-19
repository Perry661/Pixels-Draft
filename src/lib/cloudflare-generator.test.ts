import { describe, expect, it, vi } from 'vitest'
import {
  buildCloudflarePixelPrompt,
  generateCloudflareImage,
} from './cloudflare-generator'

describe('buildCloudflarePixelPrompt', () => {
  it('wraps the user prompt in pixel-draft instructions', () => {
    const result = buildCloudflarePixelPrompt('蓝色小机器人头像')

    expect(result).toContain('蓝色小机器人头像')
    expect(result).toContain('pixel art')
    expect(result).toContain('draft')
    expect(result).toContain('centered character')
  })
})

describe('generateCloudflareImage', () => {
  it('returns a data url when the dev proxy responds with base64 image data', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({
        imageBase64: 'ZmFrZS1pbWFnZQ==',
        mimeType: 'image/png',
      }),
    }))

    const result = await generateCloudflareImage('蓝色小机器人头像', 32, 32, fetchMock as unknown as typeof fetch)

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/generate-draft',
      expect.objectContaining({
        method: 'POST',
      }),
    )
    expect(result).toBe('data:image/png;base64,ZmFrZS1pbWFnZQ==')
  })

  it('returns null when the dev proxy is unavailable or not configured', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: false,
      status: 204,
      json: async () => ({}),
    }))

    const result = await generateCloudflareImage('金色飞鸟', 32, 32, fetchMock as unknown as typeof fetch)

    expect(result).toBeNull()
  })

  it('throws when the dev proxy returns a real Cloudflare error', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: false,
      status: 502,
      json: async () => ({
        error: 'Cloudflare request failed',
      }),
    }))

    await expect(
      generateCloudflareImage('金色飞鸟', 32, 32, fetchMock as unknown as typeof fetch),
    ).rejects.toThrow('Cloudflare request failed')
  })
})
