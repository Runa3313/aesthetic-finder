import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { AestheticProfile } from '../data/aesthetics'
import { copyText } from '../lib/share'

/** Pick readable text for a swatch background. */
function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#40343A' : '#FFFFFF'
}

export function ColorPalette({ profile }: { profile: AestheticProfile }) {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (hex: string) => {
    if (await copyText(hex)) {
      setCopied(hex)
      window.setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1400)
    }
  }

  return (
    <div className="grid grid-cols-5 gap-2 sm:gap-4">
      {profile.palette.map((c, i) => (
        <button
          key={c.hex}
          type="button"
          onClick={() => copy(c.hex)}
          aria-label={`${c.name}, ${c.hex}. Copy hex code`}
          className="animate-rise group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <span
            className="relative flex h-24 items-end justify-end p-2 sm:h-40"
            style={{ background: c.hex, color: textOn(c.hex), boxShadow: c.hex.toUpperCase() === '#FFFFFF' ? 'inset 0 -1px 0 #ead9dc' : undefined }}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {copied === c.hex ? <Check size={13} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
            </span>
          </span>
          <span className="px-2 pb-2.5 pt-2 sm:px-3 sm:pb-3">
            <span className="block truncate text-[10px] font-medium text-ink sm:text-[13px]">{c.name}</span>
            <span className="block font-mono text-[9.5px] tracking-wide text-ink-soft sm:text-xs">{copied === c.hex ? 'Copied!' : c.hex}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
