import { clearApproximateBackground } from './background'
import { imageDataToDraft, readImageSourceToImageData } from './pixelate'

const CLOUDFLARE_ENDPOINT = '/api/generate-draft'
const AI_IMAGE_SIZE = 512

export function buildCloudflarePixelPrompt(prompt: string) {
  return [
    'Create a pixel art draft sprite for later manual editing.',
    'Use a centered character or object silhouette with clear large color blocks.',
    'Keep the composition simple, readable, front-facing or 3/4 view, with minimal background noise.',
    'Prefer transparent or plain light background and strong shape readability.',
    'The subject request is:',
    prompt,
  ].join(' ')
}

export function buildCloudflareReferencePrompt(prompt: string) {
  return [
    'Turn the reference image into a simple editable pixel art draft.',
    'Keep the main silhouette, major color blocks, and subject readable.',
    'Avoid detailed rendering, text, complex background, and visual noise.',
    'Use a plain background so it can be removed cleanly after generation.',
    'If there is a user prompt, follow it while preserving the reference subject:',
    prompt || 'preserve the main subject as a pixel draft',
  ].join(' ')
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()

    reader.onerror = () => reject(new Error('图片读取失败'))
    reader.onload = () => resolve(String(reader.result))

    reader.readAsDataURL(file)
  })
}

export async function generateCloudflareImage(
  prompt: string,
  width: number,
  height: number,
  fetchImpl: typeof fetch = fetch,
) {
  const response = await fetchImpl(CLOUDFLARE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: buildCloudflarePixelPrompt(prompt),
      width,
      height,
      generationWidth: AI_IMAGE_SIZE,
      generationHeight: AI_IMAGE_SIZE,
    }),
  })

  if (response.status === 204 || response.status === 404 || response.status === 503) {
    return null
  }

  const payload = await response.json()

  if (!response.ok) {
    throw new Error(payload.error ?? 'Cloudflare request failed')
  }

  return `data:${payload.mimeType ?? 'image/png'};base64,${payload.imageBase64}`
}

export async function generateCloudflareDraft(
  prompt: string,
  width: number,
  height: number,
  fetchImpl: typeof fetch = fetch,
) {
  const imageSource = await generateCloudflareImage(prompt, width, height, fetchImpl)

  if (!imageSource) {
    return null
  }

  const imageData = await readImageSourceToImageData(imageSource, width, height)
  const clearedImageData = clearApproximateBackground(imageData)
  return imageDataToDraft(clearedImageData)
}

export async function generateCloudflareReferenceDraft(
  file: File,
  prompt: string,
  width: number,
  height: number,
  fetchImpl: typeof fetch = fetch,
) {
  const referenceImageDataUrl = await readFileAsDataUrl(file)
  const response = await fetchImpl(CLOUDFLARE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      mode: 'reference',
      prompt: buildCloudflareReferencePrompt(prompt),
      width,
      height,
      generationWidth: AI_IMAGE_SIZE,
      generationHeight: AI_IMAGE_SIZE,
      referenceImageDataUrl,
    }),
  })

  if (response.status === 204 || response.status === 404 || response.status === 503) {
    return null
  }

  const payload = await response.json()

  if (!response.ok) {
    throw new Error(payload.error ?? 'Cloudflare request failed')
  }

  const imageSource = `data:${payload.mimeType ?? 'image/png'};base64,${payload.imageBase64}`
  const imageData = await readImageSourceToImageData(imageSource, width, height)
  const clearedImageData = clearApproximateBackground(imageData)
  return imageDataToDraft(clearedImageData)
}
