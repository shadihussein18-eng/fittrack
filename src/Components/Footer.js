import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-rubber text-chalk">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-black uppercase">FitTrack</p>
          <p className="mt-2 text-sm text-chalk/70">Plan your week. Log every set. See yourself get stronger.</p>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold">Train</p>
          <ul className="text-chalk/75 [&_a]:inline-block [&_a]:py-1.5">
            <li><Link className="hover:text-white" to="/planner">Workout planner</Link></li>
            <li><Link className="hover:text-white" to="/exercises">Exercise library</Link></li>
            <li><Link className="hover:text-white" to="/log">Log a workout</Link></li>
            <li><Link className="hover:text-white" to="/progress">Your progress</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-2 font-semibold">FitTrack</p>
          <ul className="text-chalk/75 [&_a]:inline-block [&_a]:py-1.5">
            <li><Link className="hover:text-white" to="/features">Features</Link></li>
            <li><Link className="hover:text-white" to="/about">About the project</Link></li>
            <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-chalk/15">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-chalk/60">
          © {new Date().getFullYear()} FitTrack. Built by Shadi Ali Hussein for CSCI426 Advanced Web Programming.
        </p>
      </div>
    </footer>
  )
}

export default Footer
