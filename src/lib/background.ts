function colorDistance(
  redA: number,
  greenA: number,
  blueA: number,
  redB: number,
  greenB: number,
  blueB: number,
) {
  return Math.abs(redA - redB) + Math.abs(greenA - greenB) + Math.abs(blueA - blueB)
}

export function clearApproximateBackground(source: ImageData, tolerance = 45) {
  const target = {
    width: source.width,
    height: source.height,
    data: new Uint8ClampedArray(source.data),
  } as ImageData

  const backgroundRed = target.data[0]
  const backgroundGreen = target.data[1]
  const backgroundBlue = target.data[2]

  for (let index = 0; index < target.data.length; index += 4) {
    const red = target.data[index]
    const green = target.data[index + 1]
    const blue = target.data[index + 2]
    const alpha = target.data[index + 3]

    if (alpha === 0) {
      continue
    }

    const distance = colorDistance(red, green, blue, backgroundRed, backgroundGreen, backgroundBlue)
    if (distance <= tolerance) {
      target.data[index + 3] = 0
    }
  }

  return target
}
