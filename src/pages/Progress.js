import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import PageHeader from '../Components/PageHeader'
import CountUp from '../Components/CountUp'
import Reveal from '../Components/Reveal'
import { exerciseId } from '../data/plans'
import { useWorkouts, isoDate, entryVolume, bestWeight, formatDate } from '../context/WorkoutContext'

/** Best weight per session for one exercise, drawn as a simple SVG line chart. */
function LiftChart({ points }) {
  const W = 640, H = 240, P = { l: 44, r: 16, t: 16, b: 32 }
  if (points.length < 2) {
    return <p className="py-10 text-center text-steel">Log this exercise on two different days to see a trend line.</p>
  }
  const ys = points.map((p) => p.y)
  const min = Math.floor((Math.min(...ys) - 2.5) / 5) * 5
  const max = Math.ceil((Math.max(...ys) + 2.5) / 5) * 5
  const x = (i) => P.l + (i / (points.length - 1)) * (W - P.l - P.r)
  const y = (v) => P.t + (1 - (v - min) / (max - min || 1)) * (H - P.t - P.b)
  const ticks = [min, (min + max) / 2, max]
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.y)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
      aria-label={`Best weight rose from ${points[0].y} kg to ${points[points.length - 1].y} kg over ${points.length} sessions`}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} stroke="#c6cac4" strokeDasharray="3 4" />
          <text x={P.l - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#5d6662">{t}</text>
        </g>
      ))}
      <path d={path} pathLength="1" className="draw-line" fill="none" stroke="#2456a6" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.y)} r="4.5" fill="#f7f8f5" stroke="#2456a6" strokeWidth="2.5"
          className="fade-in" style={{ animationDelay: `${(i / points.length) * 600}ms` }}>
          <title>{`${formatDate(p.date)}: ${p.y} kg`}</title>
        </circle>
      ))}
      <text x={P.l} y={H - 8} fontSize="12" fill="#5d6662">{formatDate(points[0].date, { day: 'numeric', month: 'short' })}</text>
      <text x={W - P.r} y={H - 8} fontSize="12" fill="#5d6662" textAnchor="end">
        {formatDate(points[points.length - 1].date, { day: 'numeric', month: 'short' })}
      </text>
    </svg>
  )
}

export default function Progress() {
  const { entries, loadSample, clearAll, deleteEntry } = useWorkouts()
  const [confirmClear, setConfirmClear] = useState(false)

  const exercises = useMemo(() => {
    const counts = {}
    entries.forEach((e) => { counts[e.exercise] = (counts[e.exercise] ?? 0) + 1 })
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a])
  }, [entries])
  const [picked, setPicked] = useState('')
  const current = exercises.includes(picked) ? picked : exercises[0]

  const byDate = useMemo(() => {
    const groups = {}
    entries.forEach((e) => { (groups[e.date] ??= []).push(e) })
    return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a))
  }, [entries])

  if (entries.length === 0) {
    return (
      <>
        <PageHeader title="Your progress">Your workout history, best lifts and weekly totals live here.</PageHeader>
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="max-w-xl rounded-lg border-2 border-dashed border-steel/50 p-8">
            <h2 className="text-3xl font-black uppercase">No workouts yet</h2>
            <p className="mt-2 text-steel">
              Log your first exercise to start your history. Want to look around first? Load six weeks of example training.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/log" className="btn-primary">Log a workout</Link>
              <button onClick={loadSample} className="btn-ghost">Load example data</button>
            </div>
          </div>
        </div>
      </>
    )
  }

  const points = entries
    .filter((e) => e.exercise === current)
    .reduce((acc, e) => {
      const found = acc.find((p) => p.date === e.date)
      if (found) found.y = Math.max(found.y, bestWeight(e))
      else acc.push({ date: e.date, y: bestWeight(e) })
      return acc
    }, [])
    .sort((a, b) => a.date.localeCompare(b.date))
  const pb = Math.max(...points.map((p) => p.y))
  const gain = points.length > 1 ? points[points.length - 1].y - points[0].y : 0

  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7)
  const weekIso = isoDate(weekAgo)
  const thisWeek = entries.filter((e) => e.date > weekIso)
  const totalVolume = entries.reduce((s, e) => s + entryVolume(e), 0)

  const stats = [
    { label: 'Workouts logged', value: byDate.length },
    { label: 'Sets in the last 7 days', value: thisWeek.reduce((s, e) => s + e.sets.length, 0) },
    { label: 'Total kg lifted', value: Math.round(totalVolume) },
    { label: 'Exercises tracked', value: exercises.length },
  ]

  // Personal records: best weight per exercise, filtered and sorted
  // highest first (the same filter + sort steps as the GradeReport example).
  const records = exercises
    .map((name) => {
      const list = entries.filter((e) => e.exercise === name)
      return { name, best: Math.max(...list.map(bestWeight)), sessions: new Set(list.map((e) => e.date)).size }
    })
    .filter((r) => r.best > 0)
  const ranked = [...records].sort((a, b) => b.best - a.best)
  const top = ranked[0]?.best ?? 1

  return (
    <>
      <PageHeader title="Your progress">Your workout history, best lifts and weekly totals.</PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-12">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border-2 border-rubber bg-rubber lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-chalk p-5">
              <dt className="text-sm text-steel">{s.label}</dt>
              <dd className="num mt-1 font-display text-4xl font-black sm:text-5xl"><CountUp value={s.value} /></dd>
            </div>
          ))}
        </dl>

        <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_16rem]">
          <div className="rounded-lg border-2 border-rubber bg-chalk p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-black uppercase">Best weight per session</h2>
              <label className="text-sm">
                <span className="sr-only">Exercise</span>
                <select className="field w-auto" value={current} onChange={(e) => setPicked(e.target.value)}>
                  {exercises.map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
            </div>
            <div className="mt-4"><LiftChart key={current} points={points} /></div>
          </div>
          <div className="grid content-start gap-4">
            <div className="rounded-lg bg-plate-red p-5 text-white">
              <p className="text-sm text-white">Personal best, {current}</p>
              <p className="num font-display text-6xl font-black"><CountUp value={pb} decimals={pb % 1 ? 2 : 0} /><span className="text-2xl"> kg</span></p>
            </div>
            <div className="rounded-lg border-2 border-rubber bg-chalk p-5">
              <p className="text-sm text-steel">Change since first session</p>
              <p className="num font-display text-5xl font-black">
                {gain > 0 ? '+' : ''}<CountUp value={gain} decimals={gain % 1 ? 2 : 0} /><span className="text-xl"> kg</span>
              </p>
              <p className="mt-1 text-sm text-steel">across {points.length} {points.length === 1 ? 'session' : 'sessions'}</p>
            </div>
          </div>
        </section>

        <Reveal as="section" className="mt-14">
          <h2 className="text-4xl font-black uppercase">Personal records</h2>
          <p className="mt-2 text-steel">Your heaviest set for each exercise, highest first.</p>
          <ol className="mt-6 space-y-3">
            {ranked.map((r, i) => (
              <li key={r.name} className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[2rem_14rem_minmax(0,1fr)_auto]">
                <span className="num font-display text-2xl font-black text-steel">{i + 1}</span>
                <Link to={`/exercises/${exerciseId(r.name)}`} className="truncate font-semibold hover:underline">{r.name}</Link>
                <span className="col-span-3 col-start-2 row-start-2 h-3 overflow-hidden rounded-full bg-line sm:col-span-1 sm:col-start-3 sm:row-start-1" aria-hidden="true">
                  <span
                    className="grow-x block h-full rounded-full"
                    style={{ width: `${(r.best / top) * 100}%`, background: i === 0 ? '#c8322b' : '#1e2422', '--i': i }}
                  />
                </span>
                <span className="num text-right font-display text-2xl font-black">{r.best} kg</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <section className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-4xl font-black uppercase">Workout history</h2>
            {confirmClear ? (
              <span className="drop-in flex flex-wrap items-center gap-2 text-sm">
                Delete all {entries.length} entries and your saved plan?
                <button onClick={() => { clearAll(); setConfirmClear(false) }} className="rounded bg-plate-red px-3 py-1.5 font-semibold text-white">
                  Delete all
                </button>
                <button onClick={() => setConfirmClear(false)} className="rounded px-3 py-1.5 font-semibold hover:bg-line/60">Keep</button>
              </span>
            ) : (
              <button onClick={() => setConfirmClear(true)} className="text-sm font-semibold text-steel underline underline-offset-4 hover:text-plate-red">
                Delete all data
              </button>
            )}
          </div>
          <div className="mt-6 space-y-4">
            {byDate.map(([date, list]) => (
              <details key={date} className="group rounded-lg border-2 border-rubber bg-chalk" open={date === byDate[0][0]}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 sm:px-6">
                  <span>
                    <span className="font-display text-2xl font-black uppercase">{formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                    <span className="block text-sm text-steel">
                      {list.length} {list.length === 1 ? 'exercise' : 'exercises'},{' '}
                      {Math.round(list.reduce((s, e) => s + entryVolume(e), 0)).toLocaleString()} kg total
                    </span>
                  </span>
                  <span className="text-2xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <ul className="divide-y divide-line border-t border-line">
                  {list.map((e) => (
                    <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
                      <span className="font-semibold">{e.exercise}</span>
                      <span className="flex items-center gap-3">
                        <span className="num text-sm text-steel">{e.sets.map((s) => `${s.reps}×${s.weight}`).join('  ')} kg</span>
                        <button onClick={() => deleteEntry(e.id)} className="press inline-flex size-11 items-center justify-center rounded text-steel hover:bg-line/60 hover:text-plate-red"
                          aria-label={`Delete ${e.exercise}`} title="Delete"><DeleteOutlinedIcon fontSize="small" /></button>
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
