import { createBlankDraft } from './draft'

export function pixelateImageData(source: ImageData, width: number, height: number) {
  const target = {
    width,
    height,
    data: new Uint8ClampedArray(width * height * 4),
  } as ImageData

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const sourceX = Math.floor((x / width) * source.width)
      const sourceY = Math.floor((y / height) * source.height)
      const sourceIndex = (sourceY * source.width + sourceX) * 4
      const targetIndex = (y * width + x) * 4

      target.data[targetIndex] = source.data[sourceIndex]
      target.data[targetIndex + 1] = source.data[sourceIndex + 1]
      target.data[targetIndex + 2] = source.data[sourceIndex + 2]
      target.data[targetIndex + 3] = source.data[sourceIndex + 3]
    }
  }

  return target
}

export function imageDataToDraft(source: ImageData) {
  const draft = createBlankDraft(source.width, source.height, 'image')

  for (let y = 0; y < source.height; y += 1) {
    for (let x = 0; x < source.width; x += 1) {
      const index = (y * source.width + x) * 4
      const alpha = source.data[index + 3]

      if (alpha === 0) {
        continue
      }

      const red = source.data[index]
      const green = source.data[index + 1]
      const blue = source.data[index + 2]
      draft.pixels[y][x] = `rgb(${red}, ${green}, ${blue})`
    }
  }

  return draft
}

export function readImageFileToImageData(file: File, width: number, height: number): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onerror = () => reject(new Error('图片读取失败'))
    reader.onload = () => {
      const image = new Image()
      image.onerror = () => reject(new Error('图片加载失败'))
      image.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const context = canvas.getContext('2d')

        if (!context) {
          reject(new Error('Canvas 2D context unavailable'))
          return
        }

        context.imageSmoothingEnabled = false
        context.drawImage(image, 0, 0, width, height)
        resolve(context.getImageData(0, 0, width, height))
      }

      image.src = String(reader.result)
    }

    reader.readAsDataURL(file)
  })
}

export function readImageSourceToImageData(source: string, width: number, height: number): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const image = new Image()

    image.onerror = () => reject(new Error('图片加载失败'))
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d')

      if (!context) {
        reject(new Error('Canvas 2D context unavailable'))
        return
      }

      context.imageSmoothingEnabled = false
      context.drawImage(image, 0, 0, width, height)
      resolve(context.getImageData(0, 0, width, height))
    }

    image.src = source
  })
}
