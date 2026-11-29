import { Link, useNavigate, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import PlateDot from '../Components/PlateDot'
import Reveal from '../Components/Reveal'
import useExercises from '../hooks/useExercises'
import { goalsUsing } from '../data/plans'
import { useWorkouts, bestWeight, formatDate } from '../context/WorkoutContext'

// Pattern: Detail / Record. One exercise, built from the :exerciseId in the URL.
export default function ExerciseDetail() {
  const { exerciseId } = useParams()
  const navigate = useNavigate()
  const { exercises, loading, error } = useExercises()
  const { entries } = useWorkouts()

  if (loading) {
    return <div className="mx-auto max-w-6xl px-5 py-16"><span className="block h-14 w-2/3 animate-pulse rounded bg-line motion-reduce:animate-none" /></div>
  }
  const exercise = exercises.find((e) => e.id === exerciseId)
  if (error || !exercise) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24">
        <h1 className="text-5xl font-black uppercase">Exercise not found</h1>
        <p className="mt-4 text-steel">{error || 'There is no exercise at this address. Pick one from the library instead.'}</p>
        <Link to="/exercises" className="btn-primary mt-6">Open the exercise library</Link>
      </div>
    )
  }

  const goals = goalsUsing(exercise.name)
  const mine = entries.filter((e) => e.exercise === exercise.name)
  const best = mine.length ? Math.max(...mine.map(bestWeight)) : null
  const index = exercises.findIndex((e) => e.id === exercise.id)
  const next = exercises[(index + 1) % exercises.length]

  return (
    <>
      <header className="border-b-2 border-rubber bg-chalk">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-10">
          <Link to="/exercises" className="inline-flex items-center gap-1 text-sm font-semibold text-plate-blue">
            <ArrowBackIcon fontSize="small" /> Exercise library
          </Link>
          <h1 className="mt-4 text-5xl font-black uppercase sm:text-7xl">{exercise.name}</h1>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
            {[['Muscle', exercise.muscle], ['Equipment', exercise.equipment], ['Level', exercise.level]].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-steel">{k}</dt>
                <dd className="text-lg font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="text-4xl font-black uppercase">How to do it</h2>
          <ol className="mt-6 space-y-4">
            {exercise.cues.map((cue, i) => (
              <Reveal as="li" key={cue} index={i} className="flex gap-4 rounded-lg border-2 border-rubber bg-chalk p-5">
                <span className="num flex size-9 shrink-0 items-center justify-center rounded-full bg-rubber font-display text-lg font-black text-chalk">
                  {i + 1}
                </span>
                <span className="pt-1 text-lg">{cue}</span>
              </Reveal>
            ))}
          </ol>
        </section>

        <aside className="space-y-6">
          <div className="rounded-lg border-2 border-rubber bg-chalk p-5">
            <h2 className="text-2xl font-extrabold uppercase">Your best</h2>
            {best === null ? (
              <p className="mt-1 text-steel">You haven’t logged this exercise yet.</p>
            ) : (
              <>
                <p className="num font-display text-5xl font-black">{best}<span className="text-xl"> kg</span></p>
                <p className="text-sm text-steel">
                  {mine.length} {mine.length === 1 ? 'entry' : 'entries'}, last on {formatDate(mine[0].date)}
                </p>
              </>
            )}
            <button
              className="btn-primary mt-4 w-full"
              onClick={() => navigate('/log', { state: { exercises: [exercise.name], session: exercise.name } })}
            >
              Log this exercise
            </button>
          </div>

          {goals.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold uppercase">In these plans</h2>
              <ul className="mt-3 space-y-2">
                {goals.map((g) => (
                  <li key={g.id}>
                    <Link to={`/planner/${g.id}`} className="flex items-center gap-3 rounded-lg border-2 border-line bg-chalk p-3 font-semibold transition-colors duration-150 hover:border-rubber">
                      <PlateDot goal={g} size="sm" /> {g.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link to={`/exercises/${next.id}`} className="block text-sm font-semibold text-plate-blue underline underline-offset-4">
            Next exercise: {next.name}
          </Link>
        </aside>
      </div>
    </>
  )
}
