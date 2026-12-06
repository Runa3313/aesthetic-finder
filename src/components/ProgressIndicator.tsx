interface ProgressIndicatorProps {
  current: number // 1-based
  total: number
}

const pad = (n: number) => String(n).padStart(2, '0')

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-4" aria-label={`Question ${current} of ${total}`}>
      <span className="font-serif text-sm tabular-nums tracking-widest text-ink">
        {pad(current)} <span className="text-ink-soft">/ {pad(total)}</span>
      </span>
      <div className="flex flex-1 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-line">
            <span
              className="block h-full rounded-full bg-rose-deep transition-all duration-500 ease-out"
              style={{ width: i < current ? '100%' : '0%' }}
            />
          </span>
        ))}
      </div>
    </div>
  )
}
