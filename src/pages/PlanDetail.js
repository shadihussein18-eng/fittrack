import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import PlateDot from '../Components/PlateDot'
import { buildWeek, exerciseId, getGoal, GOALS, LEVELS } from '../data/plans'
import { useWorkouts } from '../context/WorkoutContext'

// Dynamic page: everything shown here is generated from the URL
// (/planner/:goalId?days=4&level=beginner), so any plan can be bookmarked or shared.
export default function PlanDetail() {
  const { goalId } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { plan, savePlan } = useWorkouts()

  const goal = getGoal(goalId)
  const days = [3, 4, 5].includes(Number(params.get('days'))) ? Number(params.get('days')) : 3
  const level = params.get('level') === 'intermediate' ? 'intermediate' : 'beginner'
  const week = goal ? buildWeek(goal.id, days, level) : null

  const firstTraining = week ? week.findIndex((d) => !d.rest) : 0
  const [selected, setSelected] = useState(firstTraining)

  if (!goal) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24">
        <h1 className="text-5xl font-black uppercase">There is no “{goalId}” plan</h1>
        <p className="mt-4 text-steel">Choose one of the available goals to see its weekly plan.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {GOALS.map((g) => (
            <Link key={g.id} to={`/planner/${g.id}`} className="btn-ghost">{g.name}</Link>
          ))}
        </div>
      </div>
    )
  }

  const day = week[selected] ?? week[firstTraining]
  const isSaved = plan && plan.goal === goal.id && plan.days === days && plan.level === level
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    next.set(key, value)
    setParams(next, { replace: true })
    setSelected(0)
  }
  const totalSets = week.reduce((s, d) => s + (d.rest ? 0 : d.exercises.reduce((a, e) => a + e.sets, 0)), 0)

  return (
    <>
      <header className="border-b-2 border-rubber bg-chalk">
        <div className="mx-auto max-w-6xl px-5 pb-8 pt-12">
          <Link to="/planner" className="text-sm font-semibold text-plate-blue underline underline-offset-4">
            Change goal
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <PlateDot goal={goal} size="lg" />
            <h1 className="text-5xl font-black uppercase sm:text-7xl">{goal.name} plan</h1>
          </div>
          <p className="mt-4 max-w-2xl text-lg text-steel">{goal.summary}</p>

          <div className="mt-6 flex flex-wrap items-end gap-4">
            <label className="text-sm">
              <span className="label">Days per week</span>
              <select className="field w-auto" value={days} onChange={(e) => update('days', e.target.value)}>
                {[3, 4, 5].map((d) => <option key={d} value={d}>{d} days</option>)}
              </select>
            </label>
            <label className="text-sm">
              <span className="label">Level</span>
              <select className="field w-auto" value={level} onChange={(e) => update('level', e.target.value)}>
                {LEVELS.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </label>
            <button
              className={isSaved ? 'btn border-2 border-plate-green bg-plate-green/10 text-plate-green' : 'btn-primary'}
              onClick={() => savePlan({ goal: goal.id, days, level })}
              disabled={isSaved}
            >
              {isSaved ? 'Saved as your plan' : 'Save as my plan'}
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-3xl font-black uppercase">Your week</h2>
          <p className="text-sm text-steel">
            {days} training days, {totalSets} working sets, {goal.cardio.toLowerCase()}
          </p>
        </div>

        {/* week strip */}
        <div
          role="tablist"
          aria-label="Days of the week"
          onKeyDown={(e) => {
            const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
            if (!step) return
            e.preventDefault()
            const next = (selected + step + 7) % 7
            setSelected(next)
            e.currentTarget.children[next].focus()
          }}
          className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2">
          {week.map((d, i) => {
            const active = i === selected
            return (
              <button
                key={d.day}
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(i)}
                style={{ animationDelay: `${i * 40}ms` }}
                className={`drop-in flex min-h-24 flex-col justify-between rounded-md border-2 p-2 text-left transition-colors sm:min-h-28 sm:p-3 ${
                  active ? 'border-rubber bg-rubber text-chalk' : 'border-line bg-chalk hover:border-steel'
                }`}
              >
                <span className="font-display text-lg font-black uppercase sm:text-xl">
                  <span className="sm:hidden">{d.day.slice(0, 2)}</span>
                  <span className="hidden sm:inline">{d.day.slice(0, 3)}</span>
                </span>
                {d.rest ? (
                  <span className={`text-xs ${active ? 'text-chalk/70' : 'text-steel'}`}>Rest</span>
                ) : (
                  <span className="flex flex-col gap-1">
                    <span className="h-1.5 w-full rounded-full" style={{ background: goal.hex }} />
                    <span className="hidden text-xs font-semibold leading-tight sm:block">{d.title}</span>
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* selected day */}
        <div role="tabpanel" key={`${goal.id}-${days}-${level}-${selected}`} className="fade-in mt-6 rounded-lg border-2 border-rubber bg-chalk">
          {day.rest ? (
            <div className="p-6 sm:p-8">
              <h3 className="text-3xl font-black uppercase">{day.day}: rest day</h3>
              <p className="mt-2 max-w-xl text-steel">
                Muscles grow while you recover. Go for a walk, stretch for ten minutes and get a good night’s sleep.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-rubber p-6 sm:p-8">
                <div>
                  <p className="text-sm text-steel">{day.day}</p>
                  <h3 className="text-4xl font-black uppercase">{day.title}</h3>
                  <p className="mt-1 text-steel">{day.focus}, {goal.rest}</p>
                </div>
                <button
                  className="btn-primary"
                  onClick={() => navigate('/log', { state: { exercises: day.exercises.map((e) => e.name), session: day.title, rest: goal.restSeconds } })}
                >
                  Log this session
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left">
                  <thead className="text-sm text-steel">
                    <tr>
                      <th className="px-6 py-3 font-semibold sm:px-8">Exercise</th>
                      <th className="px-3 py-3 font-semibold">Muscle</th>
                      <th className="px-3 py-3 font-semibold">Sets</th>
                      <th className="px-6 py-3 font-semibold sm:px-8">Reps</th>
                    </tr>
                  </thead>
                  <tbody>
                    {day.exercises.map((e) => (
                      <tr key={e.name} className="border-t border-line">
                        <td className="px-6 py-4 font-semibold sm:px-8">
                          <Link to={`/exercises/${exerciseId(e.name)}`} className="underline decoration-line decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-rubber">
                            {e.name}
                          </Link>
                        </td>
                        <td className="px-3 py-4 text-steel">{e.muscle}</td>
                        <td className="num px-3 py-4 font-display text-2xl font-black">{e.sets}</td>
                        <td className="num px-6 py-4 sm:px-8">{e.reps}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
