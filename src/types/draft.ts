export type DraftSource = 'blank' | 'prompt' | 'image'

export type DraftDocument = {
  version: 1
  width: number
  height: number
  pixels: string[][]
  palette: string[]
  activeColor: string
  updatedAt: string
  source: DraftSource
  promptText?: string
}
