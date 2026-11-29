import { useState } from 'react'
import CountUp from './CountUp'

// A loaded barbell drawn with plain elements. Plate colours follow the
// competition standard and double as FitTrack's goal colours.
// Interactive mode: tap a plate to load or unload that pair; the total updates.
const BAR_KG = 20
const PLATES = [
  { kg: 25, cls: 'bg-plate-red text-white', h: 'h-full', w: 'w-5 sm:w-7', name: 'red' },
  { kg: 20, cls: 'bg-plate-blue text-white', h: 'h-[88%]', w: 'w-4 sm:w-6', name: 'blue' },
  { kg: 15, cls: 'bg-plate-yellow text-rubber', h: 'h-[74%]', w: 'w-4 sm:w-5', name: 'yellow' },
  { kg: 10, cls: 'bg-plate-green text-white', h: 'h-[60%]', w: 'w-3 sm:w-4', name: 'green' },
]

function Side({ mirrored, animate, loaded, onToggle, interactive }) {
  const order = mirrored ? PLATES : [...PLATES].reverse()
  return (
    <div className="flex h-full items-center gap-[3px]">
      {order.map((p) => {
        const i = PLATES.indexOf(p)
        const common = `${p.h} ${p.w} ${p.cls} flex items-center justify-center rounded-[3px] shadow-[inset_0_0_0_2px_rgba(0,0,0,.12)]`
        const style = {
          '--from': mirrored ? '90px' : '-90px',
          '--off': mirrored ? `${10 + i * 4}px` : `-${10 + i * 4}px`,
          animationDelay: `${300 + i * 110}ms`,
        }
        const label = <span className="hidden -rotate-90 font-display text-[11px] font-extrabold sm:block">{p.kg}</span>
        // outer wrapper runs the one-time load animation, inner element handles the toggle transition
        return (
          <div key={p.kg} className={`${p.h} flex items-center ${animate ? 'plate-in' : ''}`} style={style}>
            {interactive ? (
              <button
                type="button"
                className={`plate ${common} cursor-pointer focus-visible:outline-offset-4`}
                style={style}
                aria-pressed={loaded[p.kg]}
                aria-label={`${p.kg} kg ${p.name} plates`}
                onClick={() => onToggle(p.kg)}
              >
                {label}
              </button>
            ) : (
              <div className={`${common} h-full`} aria-hidden="true">{label}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function Barbell({ animate = true, interactive = false, compact = false, className = '' }) {
  const [loaded, setLoaded] = useState({ 25: true, 20: true, 15: true, 10: true })
  const toggle = (kg) => setLoaded((l) => ({ ...l, [kg]: !l[kg] }))
  const total = BAR_KG + PLATES.reduce((sum, p) => sum + (loaded[p.kg] ? p.kg * 2 : 0), 0)

  return (
    <div className={className}>
      <div className={`relative flex items-center ${compact ? 'h-28 sm:h-36' : 'h-40 sm:h-56'}`} role={interactive ? 'group' : undefined} aria-label={interactive ? 'Barbell plates' : undefined} aria-hidden={interactive ? undefined : true}>
        <div className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#9aa29e] via-[#d9ddd9] to-[#7d8581]" />
        <div className="relative flex h-full w-full items-center justify-between px-[4%]">
          <div className="flex h-full items-center">
            <Side animate={animate} loaded={loaded} onToggle={toggle} interactive={interactive} />
            <div className="h-6 w-3 rounded-sm bg-[#7d8581]" />
          </div>
          <div className="flex h-full items-center">
            <div className="h-6 w-3 rounded-sm bg-[#7d8581]" />
            <Side mirrored animate={animate} loaded={loaded} onToggle={toggle} interactive={interactive} />
          </div>
        </div>
      </div>
      {interactive && (
        <p className="mx-auto mt-3 flex max-w-6xl flex-wrap items-baseline justify-between gap-2 px-5 text-sm text-steel">
          <span>Tap a plate to load or unload it.</span>
          <span aria-live="polite">
            On the bar: <strong className="num font-display text-3xl font-black text-rubber"><CountUp value={total} /> kg</strong>
          </span>
        </p>
      )}
    </div>
  )
}
