import { useState, type RefObject } from 'react'
import { Download, LoaderCircle, Send } from 'lucide-react'
import type { AestheticProfile } from '../data/aesthetics'
import { renderNodeToPng, savePng } from '../lib/exportImage'
import { shareResult } from '../lib/share'

interface ShareButtonsProps {
  profile: AestheticProfile
  exportRef: RefObject<HTMLDivElement | null>
  onToast: (message: string) => void
  compact?: boolean
}

export function ShareButtons({ profile, exportRef, onToast, compact = false }: ShareButtonsProps) {
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!exportRef.current || saving) return
    setSaving(true)
    try {
      const dataUrl = await renderNodeToPng(exportRef.current, profile.theme.paper)
      const how = await savePng(dataUrl, `my-aesthetic-${profile.id}.png`)
      onToast(how === 'downloaded' ? 'Saved! Check your downloads ♡' : 'Your aesthetic is ready ♡')
    } catch (err) {
      console.warn('PNG export failed', err)
      onToast('Hmm, that didn’t work — try a screenshot for now ♡')
    } finally {
      setSaving(false)
    }
  }

  const share = async () => {
    const outcome = await shareResult(profile)
    if (outcome === 'copied') onToast('Link copied — send it to your bestie ♡')
    else if (outcome === 'failed') onToast('Couldn’t copy the link on this browser')
  }

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${compact ? 'sm:justify-center' : ''}`}>
      <button
        type="button"
        onClick={save}
        disabled={saving}
        aria-busy={saving}
        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-[15px] font-medium text-paper shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2f262b] disabled:cursor-wait disabled:opacity-80"
      >
        {saving ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <Download size={18} aria-hidden="true" />}
        {saving ? 'Creating your image…' : 'Save my aesthetic ♡'}
      </button>
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/15 bg-white px-7 py-3.5 text-[15px] font-medium text-ink shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-blush/40"
      >
        <Send size={17} aria-hidden="true" />
        Share with a friend
      </button>
    </div>
  )
}
