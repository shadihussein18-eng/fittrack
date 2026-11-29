import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PageHeader from '../Components/PageHeader'
import RestTimer from '../Components/RestTimer'
import { EXERCISE_NAMES, getGoal } from '../data/plans'
import { useWorkouts, today, entryVolume, formatDate } from '../context/WorkoutContext'

const blankSet = () => ({ reps: '', weight: '' })

export default function Log() {
  const { state } = useLocation()
  const { entries, addEntry, deleteEntry, plan } = useWorkouts()
  // rest length: from the plan session you came from, else your saved plan's goal, else 90 s
  const restSeconds = state?.rest ?? getGoal(plan?.goal)?.restSeconds ?? 90
  const fromPlan = state?.exercises ?? []

  const [date, setDate] = useState(today())
  const [exercise, setExercise] = useState(fromPlan[0] ?? '')
  const [sets, setSets] = useState([blankSet(), blankSet(), blankSet()])
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(null)

  const loggedToday = entries.filter((e) => e.date === date).map((e) => e.exercise)

  const updateSet = (i, key, value) => {
    setSets((s) => s.map((row, k) => (k === i ? { ...row, [key]: value } : row)))
    setErrors((e) => ({ ...e, sets: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const filled = sets.filter((s) => s.reps !== '' || s.weight !== '')
    const next = {}
    if (!exercise.trim()) next.exercise = 'Enter the exercise you did, for example Bench press.'
    if (filled.length === 0) next.sets = 'Add reps and weight for at least one set.'
    else if (filled.some((s) => !(Number(s.reps) > 0) || s.weight === '' || Number(s.weight) < 0))
      next.sets = 'Each set needs reps above 0 and a weight of 0 kg or more (use 0 for bodyweight).'
    setErrors(next)
    if (Object.keys(next).length) return

    const entry = {
      date,
      exercise: exercise.trim(),
      sets: filled.map((s) => ({ reps: Number(s.reps), weight: Number(s.weight) })),
      note: note.trim(),
    }
    addEntry(entry)
    setSaved(entry)
    // move on to the next exercise from the plan, if there is one
    const nextFromPlan = fromPlan.find((n) => n !== entry.exercise && !loggedToday.includes(n))
    setExercise(nextFromPlan ?? '')
    setSets([blankSet(), blankSet(), blankSet()])
    setNote('')
  }

  const recent = entries.slice(0, 8)

  return (
    <>
      <PageHeader title="Log a workout">
        Record each exercise as you finish it. Your entries are saved in this browser.
      </PageHeader>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={submit} noValidate className="rounded-lg border-2 border-rubber bg-chalk p-6 sm:p-8">
          {fromPlan.length > 0 && (
            <div className="mb-6">
              <p className="text-sm font-semibold">From your plan: {state.session}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {fromPlan.map((n) => {
                  const done = loggedToday.includes(n)
                  return (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setExercise(n)}
                      className={`rounded-full border-2 px-3 py-1 text-sm font-semibold ${
                        exercise === n ? 'border-rubber bg-rubber text-chalk' : 'border-line bg-white hover:border-steel'
                      } ${done ? 'line-through opacity-60' : ''}`}
                    >
                      {n}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
            <div>
              <label htmlFor="exercise" className="label">Exercise</label>
              <input
                id="exercise"
                list="exercise-list"
                className="field"
                value={exercise}
                placeholder="Start typing, e.g. Squat"
                onChange={(e) => { setExercise(e.target.value); setErrors((x) => ({ ...x, exercise: undefined })) }}
                aria-invalid={!!errors.exercise}
                aria-describedby={errors.exercise ? 'exercise-error' : undefined}
              />
              <datalist id="exercise-list">
                {EXERCISE_NAMES.map((n) => <option key={n} value={n} />)}
              </datalist>
              {errors.exercise && <p id="exercise-error" className="mt-1.5 text-sm font-medium text-plate-red">{errors.exercise}</p>}
            </div>
            <div>
              <label htmlFor="date" className="label">Date</label>
              <input id="date" type="date" className="field" value={date} max={today()} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="label">Sets</legend>
            <div className="grid grid-cols-[2.5rem_1fr_1fr_2.75rem] items-center gap-2 text-sm text-steel">
              <span>Set</span><span>Reps</span><span>Weight (kg)</span><span />
            </div>
            <div className="mt-1 space-y-2">
              {sets.map((s, i) => (
                <div key={i} className="grid grid-cols-[2.5rem_1fr_1fr_2.75rem] items-center gap-2">
                  <span className="num font-display text-2xl font-black">{i + 1}</span>
                  <input
                    type="number" inputMode="numeric" min="1" className="field num" aria-label={`Set ${i + 1} reps`}
                    value={s.reps} onChange={(e) => updateSet(i, 'reps', e.target.value)}
                  />
                  <input
                    type="number" inputMode="decimal" min="0" step="0.25" className="field num" aria-label={`Set ${i + 1} weight in kilograms`}
                    value={s.weight} onChange={(e) => updateSet(i, 'weight', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setSets((x) => x.filter((_, k) => k !== i))}
                    disabled={sets.length === 1}
                    className="press size-11 rounded-md text-xl text-steel hover:bg-line/60 disabled:opacity-30"
                    aria-label={`Remove set ${i + 1}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            {errors.sets && <p className="mt-2 text-sm font-medium text-plate-red">{errors.sets}</p>}
            <button
              type="button"
              onClick={() => setSets((x) => [...x, { ...(x[x.length - 1] ?? blankSet()) }])}
              className="mt-2 inline-block py-2.5 text-sm font-semibold text-plate-blue underline underline-offset-4"
            >
              Add a set
            </button>
          </fieldset>

          <div className="mt-6">
            <label htmlFor="note" className="label">Note <span className="font-normal text-steel">(optional)</span></label>
            <input id="note" className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder="How did it feel?" />
          </div>

          <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">Save exercise</button>

          {saved && (
            <p role="status" key={entries[0]?.id} className="drop-in mt-4 flex items-center gap-2 rounded-md border-2 border-plate-green bg-plate-green/10 px-4 py-3 text-sm">
              <CheckCircleIcon className="text-plate-green" fontSize="small" />
              <span>
              Saved <strong>{saved.exercise}</strong>: {saved.sets.length} {saved.sets.length === 1 ? 'set' : 'sets'},{' '}
              {Math.round(entryVolume(saved)).toLocaleString()} kg total.</span>
            </p>
          )}
        </form>

        <aside className="space-y-8">
          <RestTimer key={restSeconds} startValue={restSeconds} />
          <div>
          <div className="flex items-baseline justify-between">
            <h2 className="text-3xl font-black uppercase">Recent entries</h2>
            {entries.length > 0 && (
              <Link to="/progress" className="text-sm font-semibold text-plate-blue underline underline-offset-4">See all</Link>
            )}
          </div>
          {recent.length === 0 ? (
            <p className="mt-4 rounded-lg border-2 border-dashed border-steel/50 p-5 text-steel">
              Your saved exercises will appear here. Fill in the form to log your first one.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line rounded-lg border-2 border-rubber bg-chalk">
              {recent.map((e) => (
                <li key={e.id} className={`flex items-start justify-between gap-3 p-4 ${saved && e.id === entries[0].id ? 'row-new' : ''}`}>
                  <div>
                    <p className="font-semibold">{e.exercise}</p>
                    <p className="num text-sm text-steel">
                      {formatDate(e.date)}: {e.sets.map((s) => `${s.reps}×${s.weight}`).join(', ')} kg
                    </p>
                    {e.note && <p className="mt-1 text-sm italic text-steel">{e.note}</p>}
                  </div>
                  <button
                    onClick={() => deleteEntry(e.id)}
                    className="press inline-flex size-11 shrink-0 items-center justify-center rounded text-steel hover:bg-line/60 hover:text-plate-red"
                    aria-label={`Delete ${e.exercise} on ${formatDate(e.date)}`}
                    title="Delete"
                  >
                    <DeleteOutlineIcon fontSize="small" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          </div>
        </aside>
      </div>
    </>
  )
}
