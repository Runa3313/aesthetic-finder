import type { AestheticProfile } from '../data/aesthetics'

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

/** Link that opens the landing page with a "your friend got…" note. */
export function shareUrl(profile: AestheticProfile): string {
  const url = new URL(window.location.href)
  url.search = ''
  url.hash = ''
  url.searchParams.set('from', profile.id)
  return url.toString()
}

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed'

export async function shareResult(profile: AestheticProfile): Promise<ShareOutcome> {
  const url = shareUrl(profile)
  const text = `I got ${profile.title} ${profile.emoji} on Aesthetic Finder! Find your vibe ✨`
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: 'Aesthetic Finder', text, url })
      return 'shared'
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled'
      // Any other failure → fall back to copying the link.
    }
  }
  return (await copyText(`${text} ${url}`)) ? 'copied' : 'failed'
}
