import { Link } from 'react-router-dom'
import Barbell from '../Components/Barbell'
import PlateDot from '../Components/PlateDot'
import Reveal from '../Components/Reveal'
import CountUp from '../Components/CountUp'
import { GOALS } from '../data/plans'
import { useWorkouts, entryVolume, formatDate } from '../context/WorkoutContext'

const STEPS = [
  { title: 'Choose your goal', text: 'Muscle gain, fat loss or maintenance. Tell us how many days a week you can train.' },
  { title: 'Follow your week', text: 'Get a weekly structure with exercises, sets, reps and rest days already worked out.' },
  { title: 'Log every set', text: 'Record the weight and reps you lifted. It takes seconds between sets.' },
  { title: 'Watch the numbers climb', text: 'See your history, your best lifts and how your training volume grows.' },
]

function Snapshot() {
  const { entries, plan } = useWorkouts()
  if (entries.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-steel/50 p-6">
        <p className="font-semibold">Nothing logged yet</p>
        <p className="mt-1 text-sm text-steel">Log your first workout and your recent training will show up here.</p>
        <Link to="/log" className="btn-primary mt-4">Log a workout</Link>
      </div>
    )
  }
  const last = entries[0]
  const days = new Set(entries.map((e) => e.date)).size
  const volume = entries.reduce((s, e) => s + entryVolume(e), 0)
  return (
    <div className="rounded-lg border-2 border-rubber bg-chalk p-6">
      <dl className="grid grid-cols-2 gap-6">
        <div>
          <dt className="text-sm text-steel">Workouts logged</dt>
          <dd className="num font-display text-5xl font-black"><CountUp value={days} /></dd>
        </div>
        <div>
          <dt className="text-sm text-steel">Total kg lifted</dt>
          <dd className="num font-display text-5xl font-black"><CountUp value={Math.round(volume)} /></dd>
        </div>
      </dl>
      <p className="mt-5 border-t border-line pt-4 text-sm">
        Last entry: <strong>{last.exercise}</strong> on {formatDate(last.date)}
        {plan && <> &middot; Plan: <strong>{GOALS.find((g) => g.id === plan.goal)?.name}</strong>, {plan.days} days</>}
      </p>
      <Link to="/progress" className="mt-4 inline-block font-semibold text-plate-blue underline underline-offset-4">
        Open your progress
      </Link>
    </div>
  )
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden border-b-2 border-rubber">
        <div className="mx-auto max-w-6xl px-5 pt-14 sm:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
            <h1 className="text-[clamp(3.6rem,11vw,8.5rem)] font-black uppercase">
              <span className="line-mask"><span style={{ '--i': 0 }}>Plan the week.</span></span>
              <span className="line-mask"><span style={{ '--i': 1 }}>Log every set.</span></span>
            </h1>
            <div className="fade-in pb-3" style={{ animationDelay: '300ms' }}>
              <p className="max-w-md text-lg text-steel">
                FitTrack gives you a weekly workout plan for your goal and a simple place to record what you lift,
                so every session builds on the last one.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/planner" className="btn-primary">Build my plan</Link>
                <Link to="/log" className="btn-ghost">Log a workout</Link>
              </div>
            </div>
          </div>
        </div>
        <Barbell interactive className="mx-auto mt-10 max-w-6xl sm:mt-14" />
        <div className="mt-6 h-6 bg-rubber" aria-hidden="true" />
      </section>

      {/* Goals */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <h2 className="text-4xl font-black uppercase sm:text-5xl">Start with your goal</h2>
        <p className="mt-3 max-w-xl text-steel">
          Each goal has its own colour, borrowed from the weight plates you already know from the gym.
        </p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border-2 border-rubber bg-rubber md:grid-cols-3">
          {GOALS.map((g, i) => (
            <Reveal key={g.id} index={i} className="flex bg-chalk">
            <Link
              to={`/planner/${g.id}`}
              className="group flex flex-1 flex-col p-6 transition-colors duration-150 hover:bg-white"
            >
              <span className="inline-block self-start transition-transform duration-200 ease-out group-hover:rotate-[30deg]">
              <PlateDot goal={g} size="lg" />
              </span>
              <h3 className="mt-5 text-3xl font-black uppercase">{g.name}</h3>
              <p className="mt-2 flex-1 text-steel">{g.summary}</p>
              <p className="mt-5 text-sm font-semibold">
                {g.reps}, {g.rest}
              </p>
              <span className="mt-4 font-semibold text-plate-blue underline-offset-4 group-hover:underline">
                See the {g.name.toLowerCase()} plan
              </span>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works: a real sequence, so it is numbered */}
      <section className="bg-chalk">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-4xl font-black uppercase sm:text-5xl">How it works</h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.title} index={i} className="flex gap-4">
                  <span className="num flex size-10 shrink-0 items-center justify-center rounded-full bg-rubber font-display text-xl font-black text-chalk">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl font-extrabold uppercase">{s.title}</h3>
                    <p className="mt-1 text-steel">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="lg:pt-20">
            <h2 className="mb-4 text-2xl font-extrabold uppercase">Your training so far</h2>
            <Snapshot />
          </div>
        </div>
      </section>
    </>
  )
}
