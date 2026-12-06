import { Check } from 'lucide-react'
import type { AnswerOption, CardStyle } from '../data/questions'
import { SmartImage } from './SmartImage'
import { Sparkle } from './Decor'

interface OptionCardProps {
  option: AnswerOption
  style: CardStyle
  selected: boolean
  onSelect: () => void
  index: number
}

function SelectedBadge({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
        selected ? 'pop border-rose-deep bg-rose-deep text-white' : 'border-white/90 bg-white/70 text-transparent backdrop-blur-sm'
      }`}
    >
      <Check size={15} strokeWidth={2.5} />
    </span>
  )
}

const base =
  'group relative w-full cursor-pointer text-left transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4'

export function OptionCard({ option, style, selected, onSelect, index }: OptionCardProps) {
  const ring = selected ? 'border-rose-deep shadow-lift -translate-y-1' : 'border-line hover:-translate-y-1 hover:shadow-lift hover:border-rose'
  const delay = { animationDelay: `${80 + index * 70}ms` }

  if (style === 'photo' && option.image) {
    return (
      <button type="button" role="radio" aria-checked={selected} onClick={onSelect} style={delay} className={`${base} animate-rise flex flex-col self-start rounded-[22px] border bg-white p-1.5 ${ring}`}>
        <SelectedBadge selected={selected} />
        <SmartImage
          photo={option.image}
          alt=""
          size={{ w: 440, h: 520 }}
          eager
          className="aspect-[4/5] shrink-0 rounded-[16px]"
          imgClassName="transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="flex gap-2.5 px-2 pb-2.5 pt-3">
          <span className="font-serif text-sm italic text-rose-deep">{option.letter}.</span>
          <span className="text-[13.5px] leading-snug text-ink sm:text-[15px]">{option.label}</span>
        </div>
      </button>
    )
  }

  if (style === 'palette' && option.colors) {
    return (
      <button type="button" role="radio" aria-checked={selected} onClick={onSelect} style={delay} className={`${base} animate-rise flex flex-col self-start rounded-[22px] border bg-white p-3 ${ring}`}>
        <SelectedBadge selected={selected} />
        <div className="flex aspect-[4/3.4] overflow-hidden rounded-2xl sm:aspect-[4/3]">
          {option.colors.map((c, i) => (
            <span
              key={c}
              className="h-full flex-1 transition-[flex] duration-500 group-hover:[&:nth-child(2)]:flex-[1.6]"
              style={{ background: c, boxShadow: i === 0 ? 'inset 1px 0 0 rgb(64 52 58 / 0.06)' : undefined }}
            />
          ))}
        </div>
        <div className="flex gap-2.5 px-1 pb-1 pt-3">
          <span className="font-serif text-sm italic text-rose-deep">{option.letter}.</span>
          <span className="text-[13.5px] leading-snug text-ink sm:text-[15px]">{option.label}</span>
        </div>
      </button>
    )
  }

  // words
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      style={delay}
      className={`${base} animate-rise flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[22px] border p-5 sm:min-h-[190px] ${ring} ${
        ['bg-blush/60', 'bg-white', 'bg-cream/80', 'bg-lavender/70'][index % 4]
      }`}
    >
      <SelectedBadge selected={selected} />
      <Sparkle size={14} className="text-rose-deep/70 transition-transform duration-500 group-hover:rotate-45" />
      <div>
        <p className="font-serif text-[1.35rem] leading-[1.15] text-ink sm:text-[1.7rem]">
          {option.words?.map((w, i) => (
            <span key={w}>
              {i === (option.words?.length ?? 0) - 1 ? <em className="font-script font-medium italic">{w}</em> : w}
              {i < (option.words?.length ?? 0) - 2 ? ', ' : i === (option.words?.length ?? 0) - 2 ? ' & ' : ''}
            </span>
          ))}
        </p>
        <span className="sr-only">{option.label}</span>
      </div>
    </button>
  )
}
