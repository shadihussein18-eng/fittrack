import { useEffect, useRef, useState } from 'react'

const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Counts from the previous value to `value` with an ease-out curve. */
export default function CountUp({ value, duration = 600, decimals = 0, format = true }) {
  const [shown, setShown] = useState(reduceMotion() ? value : 0)
  const from = useRef(shown)

  useEffect(() => {
    if (reduceMotion()) { setShown(value); return }
    const start = performance.now()
    const begin = from.current
    let frame
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = begin + (value - begin) * eased
      setShown(current)
      if (t < 1) frame = requestAnimationFrame(tick)
      else from.current = value
    }
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); from.current = value }
  }, [value, duration])

  const n = Number(shown.toFixed(decimals))
  return <>{format ? n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : n}</>
}
