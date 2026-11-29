import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import PageHeader from '../Components/PageHeader'
import useExercises from '../hooks/useExercises'

// Pattern: List / Index. Search and filter the exercise library, open one to see how to do it.
export default function Exercises() {
  const { exercises, loading, error } = useExercises()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [muscle, setMuscle] = useState('All')
  const [level, setLevel] = useState('All')

  const muscles = ['All', ...new Set(exercises.map((e) => e.muscle))].sort((a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b)))

  // filter, then sort a copy alphabetically (same steps as the GradeReport example)
  const results = exercises
    .filter((e) => e.name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((e) => muscle === 'All' || e.muscle === muscle)
    .filter((e) => level === 'All' || e.level === level)
  const sorted = [...results].sort((a, b) => a.name.localeCompare(b.name))

  const clear = () => { setQuery(''); setMuscle('All'); setLevel('All') }
  const filtered = query || muscle !== 'All' || level !== 'All'

  return (
    <>
      <PageHeader title="Exercise library">
        Every exercise used in FitTrack plans, with the muscles it works and how to do it well.
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-end gap-3">
          <label className="relative min-w-0 flex-1 basis-64">
            <span className="label">Search</span>
            <SearchIcon className="pointer-events-none absolute bottom-3 left-3 text-steel" fontSize="small" />
            <input
              type="search"
              className="field pl-10"
              placeholder="Exercise name, e.g. row"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label>
            <span className="label">Muscle</span>
            <select className="field w-auto" value={muscle} onChange={(e) => setMuscle(e.target.value)}>
              {muscles.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
          <label>
            <span className="label">Level</span>
            <select className="field w-auto" value={level} onChange={(e) => setLevel(e.target.value)}>
              {['All', 'Beginner', 'Intermediate'].map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
        </div>

        <p className="mt-6 text-sm text-steel" aria-live="polite">
          {loading ? 'Loading exercises…' : `${sorted.length} of ${exercises.length} exercises`}
        </p>

        <div className="mt-2 overflow-hidden rounded-lg border-2 border-rubber bg-chalk">
          <table className="w-full text-left">
            <thead className="border-b-2 border-rubber text-sm text-steel">
              <tr>
                <th className="px-5 py-3 font-semibold">Exercise</th>
                <th className="hidden px-3 py-3 font-semibold sm:table-cell">Muscle</th>
                <th className="hidden px-3 py-3 font-semibold md:table-cell">Equipment</th>
                <th className="hidden px-3 py-3 font-semibold sm:table-cell">Level</th>
                <th className="w-10"><span className="sr-only">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {loading &&
                Array.from({ length: 6 }, (_, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="px-5 py-4" colSpan={5}>
                      <span className="block h-4 w-1/3 animate-pulse rounded bg-line motion-reduce:animate-none" />
                    </td>
                  </tr>
                ))}

              {error && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-plate-red">{error}</td>
                </tr>
              )}

              {!loading && !error && sorted.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center">
                    <p className="font-semibold">No exercises match these filters</p>
                    <button onClick={clear} className="mt-2 text-sm font-semibold text-plate-blue underline underline-offset-4">
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}

              {sorted.map((e, i) => (
                <tr
                  key={e.id}
                  onClick={() => navigate(`/exercises/${e.id}`)}
                  className="fade-in group cursor-pointer border-t border-line transition-colors duration-150 hover:bg-white"
                  style={{ animationDelay: `${Math.min(i, 10) * 20}ms` }}
                >
                  <td className="px-5 py-4">
                    <Link to={`/exercises/${e.id}`} className="font-semibold" onClick={(ev) => ev.stopPropagation()}>
                      {e.name}
                    </Link>
                    <span className="block text-sm text-steel sm:hidden">{e.muscle}, {e.level.toLowerCase()}</span>
                  </td>
                  <td className="hidden px-3 py-4 text-steel sm:table-cell">{e.muscle}</td>
                  <td className="hidden px-3 py-4 text-steel md:table-cell">{e.equipment}</td>
                  <td className="hidden px-3 py-4 sm:table-cell">{e.level}</td>
                  <td className="pr-3 text-steel">
                    <ChevronRightIcon className="transition-transform duration-150 group-hover:translate-x-1" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered && sorted.length > 0 && (
          <button onClick={clear} className="mt-4 text-sm font-semibold text-plate-blue underline underline-offset-4">Clear filters</button>
        )}
      </div>
    </>
  )
}
