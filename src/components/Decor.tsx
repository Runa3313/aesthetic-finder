import type { CSSProperties } from 'react'

interface DecorProps {
  className?: string
  style?: CSSProperties
  size?: number
  color?: string
}

/** Four-point sparkle star. */
export function Sparkle({ className = '', style, size = 16, color = 'currentColor' }: DecorProps) {
  return (
    <svg aria-hidden="true" className={className} style={style} width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 0c.6 5.6 2.6 9.4 12 12-9.4 2.6-11.4 6.4-12 12-.6-5.6-2.6-9.4-12-12C9.4 9.4 11.4 5.6 12 0Z" />
    </svg>
  )
}

/** Thin hand-drawn heart outline. */
export function HeartLine({ className = '', style, size = 18, color = 'currentColor' }: DecorProps) {
  return (
    <svg aria-hidden="true" className={className} style={style} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20.5s-7.5-4.6-9.2-9.6C1.6 7.3 3.7 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.3 0 5.4 3.3 4.2 6.9-1.7 5-9.2 9.6-9.2 9.6Z" />
    </svg>
  )
}

/** Delicate ribbon bow. */
export function Bow({ className = '', style, size = 28, color = 'currentColor' }: DecorProps) {
  return (
    <svg aria-hidden="true" className={className} style={style} width={size} height={size * 0.8} viewBox="0 0 40 32" fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c-3-5-9-9.5-14-8.5S1 10 3 14s11 2 17-1Z" />
      <path d="M20 13c3-5 9-9.5 14-8.5S39 10 37 14s-11 2-17-1Z" />
      <circle cx="20" cy="13.5" r="2.4" fill={color} fillOpacity={0.25} />
      <path d="M18.5 15.5 13 30M21.5 15.5 27 30" />
    </svg>
  )
}

/** Small row of decorative marks used as section dividers. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 text-rose-deep/70 ${className}`}>
      <span className="h-px w-10 bg-current opacity-40" />
      <Sparkle size={10} />
      <HeartLine size={14} />
      <Sparkle size={10} />
      <span className="h-px w-10 bg-current opacity-40" />
    </div>
  )
}
