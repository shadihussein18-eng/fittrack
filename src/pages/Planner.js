import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../Components/PageHeader'
import PlateDot from '../Components/PlateDot'
import { GOALS, LEVELS } from '../data/plans'
import { useWorkouts } from '../context/WorkoutContext'

function Choice({ name, value, checked, onChange, children }) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-4 rounded-lg border-2 p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-plate-blue ${
        checked ? 'border-rubber bg-white' : 'border-line bg-chalk hover:border-steel'
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  )
}

export default function Planner() {
  const { plan } = useWorkouts()
  const navigate = useNavigate()
  const [goal, setGoal] = useState(plan?.goal ?? 'muscle-gain')
  const [days, setDays] = useState(plan?.days ?? 3)
  const [level, setLevel] = useState(plan?.level ?? 'beginner')

  const submit = (e) => {
    e.preventDefault()
    navigate(`/planner/${goal}?days=${days}&level=${level}`)
  }

  return (
    <>
      <PageHeader title="Workout planner">
        Answer three questions and FitTrack builds a week of training around your goal.
      </PageHeader>

      <form onSubmit={submit} className="mx-auto max-w-6xl space-y-12 px-5 py-12">
        <fieldset>
          <legend className="font-display text-3xl font-black uppercase">What is your goal?</legend>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {GOALS.map((g) => (
              <Choice key={g.id} name="goal" value={g.id} checked={goal === g.id} onChange={() => setGoal(g.id)}>
                <PlateDot goal={g} />
                <span>
                  <span className="block font-semibold">{g.name}</span>
                  <span className="block text-sm text-steel">{g.reps}</span>
                </span>
              </Choice>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-3xl font-black uppercase">How many days a week can you train?</legend>
          <div className="mt-5 inline-flex overflow-hidden rounded-lg border-2 border-rubber">
            {[3, 4, 5].map((d) => (
              <label
                key={d}
                className={`cursor-pointer px-7 py-3 font-display text-2xl font-black has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-plate-blue ${
                  days === d ? 'bg-rubber text-chalk' : 'bg-chalk hover:bg-white'
                } ${d !== 3 ? 'border-l-2 border-rubber' : ''}`}
              >
                <input type="radio" name="days" className="sr-only" checked={days === d} onChange={() => setDays(d)} />
                <span className="num">{d}</span>
                <span className="sr-only"> days</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-3xl font-black uppercase">How experienced are you?</legend>
          <div className="mt-5 grid gap-3 md:max-w-2xl md:grid-cols-2">
            {LEVELS.map((l) => (
              <Choice key={l.id} name="level" value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)}>
                <span>
                  <span className="block font-semibold">{l.name}</span>
                  <span className="block text-sm text-steel">{l.note}</span>
                </span>
              </Choice>
            ))}
          </div>
        </fieldset>

        <button type="submit" className="btn-primary px-8 text-lg">Show my week</button>
      </form>
    </>
  )
}
