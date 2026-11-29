// Small weight-plate disc used to mark a goal.
export default function PlateDot({ goal, size = 'md' }) {
  const s = size === 'lg' ? 'size-16 text-xl' : size === 'sm' ? 'size-7 text-[11px]' : 'size-11 text-sm'
  const dark = goal.id === 'fat-loss'
  return (
    <span
      className={`${s} relative inline-flex shrink-0 items-center justify-center rounded-full font-display font-extrabold ${dark ? 'text-rubber' : 'text-white'}`}
      style={{ background: goal.hex, boxShadow: 'inset 0 0 0 4px rgba(0,0,0,.14)' }}
      aria-hidden="true"
    >
      {goal.plate}
    </span>
  )
}
