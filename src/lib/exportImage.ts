import { toPng } from 'html-to-image'

/** Resolve once every <img> inside the node has loaded (or failed → fallback shown). */
export async function waitForImages(node: HTMLElement, timeoutMs = 12000): Promise<void> {
  const deadline = Date.now() + timeoutMs
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

  // 1. every image finished downloading (successfully or not)
  while (Date.now() < deadline && Array.from(node.querySelectorAll('img')).some((img) => !img.complete)) await sleep(100)
  // 2. decode() guarantees pixels are ready to paint, not just downloaded
  await Promise.all(
    Array.from(node.querySelectorAll('img')).map((img) => (img.naturalWidth > 0 ? img.decode().catch(() => undefined) : undefined)),
  )
  // 3. React has swapped every shimmer placeholder for its photo (or its fallback)
  while (Date.now() < deadline && node.querySelector('.shimmer')) await sleep(60)
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
}

export async function renderNodeToPng(node: HTMLElement, background: string): Promise<string> {
  await document.fonts.ready
  await waitForImages(node)
  const options = { pixelRatio: 2, backgroundColor: background, cacheBust: false, skipAutoScale: true }
  // Safari sometimes paints images on the 2nd pass only — warm up once, keep the second.
  await toPng(node, options).catch(() => undefined)
  return toPng(node, options)
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

/**
 * Save the PNG. On phones that support sharing files (iOS Safari, Android
 * Chrome) we open the share sheet so it can go straight to Photos; otherwise
 * we download the file.
 */
export async function savePng(dataUrl: string, filename: string): Promise<'shared' | 'downloaded'> {
  const isTouch = window.matchMedia('(pointer: coarse)').matches
  if (isTouch && typeof navigator.canShare === 'function') {
    try {
      const blob = await (await fetch(dataUrl)).blob()
      const file = new File([blob], filename, { type: 'image/png' })
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'My aesthetic' })
        return 'shared'
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'shared'
    }
  }
  downloadDataUrl(dataUrl, filename)
  return 'downloaded'
}
