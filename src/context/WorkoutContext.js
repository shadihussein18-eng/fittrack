import { createContext, useContext, useEffect, useState } from 'react'

// Stores the user's chosen plan and logged exercises in the browser (localStorage),
// so data survives page reloads without needing a backend in Phase 1.

const WorkoutContext = createContext(null)
const STORAGE_KEY = 'fittrack:v1'

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved && Array.isArray(saved.entries)) return saved
  } catch {
    /* storage unavailable or corrupted: start fresh */
  }
  return { plan: null, entries: [] }
}

const newId = () => Math.random().toString(36).slice(2, 10)

export function WorkoutProvider({ children }) {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore quota / private mode errors */
    }
  }, [state])

  const savePlan = (plan) => setState((s) => ({ ...s, plan }))

  // entry: { date: 'YYYY-MM-DD', exercise, sets: [{ reps, weight }], note }
  const addEntry = (entry) =>
    setState((s) => ({ ...s, entries: [{ ...entry, id: newId() }, ...s.entries] }))

  const deleteEntry = (id) =>
    setState((s) => ({ ...s, entries: s.entries.filter((e) => e.id !== id) }))

  const loadSample = () => setState((s) => ({ ...s, entries: sampleEntries() }))
  const clearAll = () => setState({ plan: null, entries: [] })

  return (
    <WorkoutContext.Provider value={{ ...state, savePlan, addEntry, deleteEntry, loadSample, clearAll }}>
      {children}
    </WorkoutContext.Provider>
  )
}

export function useWorkouts() {
  const ctx = useContext(WorkoutContext)
  if (!ctx) throw new Error('useWorkouts must be used inside <WorkoutProvider>')
  return ctx
}

// ---- helpers shared by the Log and Progress pages ----

/** YYYY-MM-DD in the user's own time zone (toISOString would use UTC). */
export const isoDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const today = () => isoDate(new Date())

export const entryVolume = (e) => e.sets.reduce((sum, s) => sum + s.reps * s.weight, 0)

export const bestWeight = (e) => Math.max(...e.sets.map((s) => s.weight))

export function formatDate(iso, opts = { weekday: 'short', day: 'numeric', month: 'short' }) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', opts)
}

/** Six weeks of realistic demo data for presenting the app. */
function sampleEntries() {
  const out = []
  const start = new Date()
  start.setDate(start.getDate() - 41)
  const lifts = [
    { exercise: 'Barbell back squat', base: 60, step: 2.5, reps: 8 },
    { exercise: 'Bench press', base: 45, step: 1.25, reps: 8 },
    { exercise: 'Bent-over row', base: 40, step: 1.25, reps: 10 },
    { exercise: 'Romanian deadlift', base: 55, step: 2.5, reps: 10 },
    { exercise: 'Overhead press', base: 27.5, step: 1.25, reps: 8 },
  ]
  for (let week = 0; week < 6; week++) {
    ;[0, 2, 4].forEach((dayOffset, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + week * 7 + dayOffset)
      const date = isoDate(d)
      const picks = i === 1 ? [lifts[3], lifts[4]] : [lifts[0], lifts[1], lifts[2]]
      picks.forEach((l) => {
        const w = l.base + l.step * week
        out.push({
          id: newId(),
          date,
          exercise: l.exercise,
          sets: [0, 1, 2].map((k) => ({ reps: k === 2 ? l.reps - 1 : l.reps, weight: w })),
          note: '',
        })
      })
    })
  }
  return out.reverse()
}
