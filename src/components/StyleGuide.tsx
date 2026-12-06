import type { AestheticProfile } from '../data/aesthetics'
import { SmartImage } from './SmartImage'
import { Sparkle } from './Decor'

function SectionTitle({ kicker, title, accent }: { kicker: string; title: string; accent: string }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-3">
      <h3 className="font-serif text-2xl text-ink sm:text-[1.9rem]">{title}</h3>
      <span className="font-script text-lg italic" style={{ color: accent }}>
        {kicker}
      </span>
    </div>
  )
}

export function StyleGuide({ profile }: { profile: AestheticProfile }) {
  const { accent, accentSoft } = profile.theme

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* OUTFIT INSPO — tall editorial cards */}
      <section>
        <SectionTitle kicker="what to wear" title="Outfit Inspo" accent={accent} />
        <div className="grid gap-6 sm:grid-cols-3 sm:gap-5">
          {profile.outfits.map((o, i) => (
            <article key={o.title} className={`group ${i === 1 ? 'sm:mt-10' : ''}`}>
              <div className="relative overflow-hidden rounded-[20px] shadow-soft">
                <SmartImage photo={o.image} alt={o.title} size={{ w: 600, h: 780 }} className="aspect-[4/5] sm:aspect-[3/4]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-serif text-xs italic tracking-wide text-ink">
                  No. {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h4 className="mt-4 font-serif text-xl text-ink">{o.title}</h4>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{o.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MAKEUP & BEAUTY — list with round portraits */}
      <section>
        <SectionTitle kicker="the glow-up" title="Makeup & Beauty" accent={accent} />
        <ul className="divide-y divide-line">
          {profile.beauty.map((b, i) => (
            <li key={b.title} className="flex items-center gap-5 py-5 first:pt-0 sm:gap-7">
              <SmartImage photo={b.image} alt={b.title} size={{ w: 240, h: 240 }} className="h-20 w-20 shrink-0 rounded-full ring-4 ring-white shadow-soft sm:h-28 sm:w-28" />
              <div className="min-w-0">
                <p className="font-script text-base italic" style={{ color: accent }}>
                  step {i + 1}
                </p>
                <h4 className="font-serif text-lg text-ink sm:text-xl">{b.title}</h4>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* YOUR LITTLE ESSENTIALS — editorial still-life cards */}
      <section>
        <SectionTitle kicker="the little things" title="Your Little Essentials" accent={accent} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-5">
          {profile.essentials.map((e, i) => (
            <article key={e.title} className={`group relative ${i % 2 === 1 ? 'sm:mt-8' : ''}`}>
              <div className="relative overflow-hidden rounded-[18px] shadow-soft transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-lift">
                <SmartImage
                  photo={e.image}
                  alt={e.title}
                  size={{ w: 520, h: 650 }}
                  className="aspect-[4/5]"
                  imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/85 px-2.5 py-0.5 font-serif text-[11px] italic text-ink backdrop-blur-sm">
                  N° {String(i + 1).padStart(2, '0')}
                </span>
                <Sparkle
                  size={13}
                  color="#ffffff"
                  className="absolute bottom-3 right-3 opacity-0 drop-shadow transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100"
                />
              </div>
              <h4 className="mt-3.5 font-serif text-[17px] leading-snug text-ink sm:text-lg">{e.title}</h4>
              <p className="mt-0.5 font-script text-[16px] italic leading-snug" style={{ color: accent }}>
                {e.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* YOUR LIFESTYLE — numbered notes */}
      <section>
        <SectionTitle kicker="how you spend your days" title="Your Lifestyle" accent={accent} />
        <div className="grid gap-4 sm:grid-cols-3">
          {profile.lifestyle.map((l, i) => (
            <div key={l.title} className="relative overflow-hidden rounded-[22px] p-6" style={{ background: i === 1 ? '#ffffff' : accentSoft, border: i === 1 ? '1px solid #ead9dc' : undefined }}>
              <Sparkle size={12} className="absolute right-5 top-5" color={accent} />
              <span className="font-script text-5xl italic leading-none" style={{ color: accent }}>
                {i + 1}
              </span>
              <h4 className="mt-3 font-serif text-xl text-ink">{l.title}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{l.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
