import { useEffect, useState } from 'react'
import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import ReplayIcon from '@mui/icons-material/Replay'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import PauseIcon from '@mui/icons-material/Pause'

// Same idea as the Hook1 counter from class: a prop sets the starting value,
// useState holds the count, and buttons decrease, increase or reset it.
// useEffect adds the countdown that ticks once a second while running.

const R = 52
const CIRCUMFERENCE = 2 * Math.PI * R

function format(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function RestTimer({ startValue = 90, color = '#2456a6' }) {
  const [length, setLength] = useState(startValue) // the full rest period
  const [seconds, setSeconds] = useState(startValue) // what is left
  const [running, setRunning] = useState(false)

  // tick down once a second while running
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [running])

  // stop when the countdown reaches zero
  useEffect(() => {
    if (running && seconds === 0) {
      setRunning(false)
      navigator.vibrate?.(200)
    }
  }, [running, seconds])

  const change = (delta) => {
    const next = Math.min(600, Math.max(15, length + delta))
    setLength(next)
    setSeconds((s) => Math.min(600, Math.max(0, s + (next - length))))
  }
  const reset = () => { setRunning(false); setSeconds(length) }
  const toggle = () => {
    if (seconds === 0) setSeconds(length)
    setRunning((r) => !r)
  }

  const done = seconds === 0
  const offset = CIRCUMFERENCE * (1 - seconds / length)
  const iconBtn = 'press inline-flex size-11 items-center justify-center rounded-full border-2 border-line bg-white text-rubber hover:border-rubber disabled:opacity-40'

  return (
    <section aria-labelledby="timer-title" className="rounded-lg border-2 border-rubber bg-chalk p-5">
      <h2 id="timer-title" className="text-2xl font-extrabold uppercase">Rest timer</h2>
      <div className="mt-3 flex items-center gap-5">
        <div className="relative size-32 shrink-0">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={R} fill="none" stroke="#c6cac4" strokeWidth="9" />
            <circle
              cx="60" cy="60" r={R} fill="none" stroke={done ? '#2a8253' : color} strokeWidth="9" strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE} strokeDashoffset={offset} className="timer-ring"
            />
          </svg>
          <span className="num absolute inset-0 flex items-center justify-center font-display text-4xl font-black" aria-live="off">
            {format(seconds)}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-sm text-steel" aria-live="polite">
            {done ? 'Rest over. Start your next set.' : running ? 'Resting…' : `Rest for ${format(length)} between sets.`}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn-primary press !size-11 !p-0 !rounded-full" onClick={toggle}
              aria-label={running ? 'Pause timer' : 'Start timer'}>
              {running ? <PauseIcon /> : <PlayArrowIcon />}
            </button>
            <button type="button" className={iconBtn} onClick={() => change(-15)} disabled={length <= 15} aria-label="Decrease rest by 15 seconds">
              <RemoveIcon fontSize="small" />
            </button>
            <button type="button" className={iconBtn} onClick={() => change(15)} disabled={length >= 600} aria-label="Increase rest by 15 seconds">
              <AddIcon fontSize="small" />
            </button>
            <button type="button" className={iconBtn} onClick={reset} aria-label="Reset timer">
              <ReplayIcon fontSize="small" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
