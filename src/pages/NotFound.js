import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24">
      <h1 className="text-6xl font-black uppercase sm:text-8xl">Page not found</h1>
      <p className="mt-4 text-lg text-steel">This address doesn’t match any page on FitTrack. Check the link, or head back to the start.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">Go to home</Link>
        <Link to="/planner" className="btn-ghost">Open the planner</Link>
      </div>
    </div>
  )
}
