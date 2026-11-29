import { Link } from 'react-router-dom'
import PageHeader from '../Components/PageHeader'

const PROBLEMS = [
  { title: 'Generic plans', text: 'Many people follow workout plans that were never written for their own goal.' },
  { title: 'Lost progress', text: 'Weights and reps are recorded inconsistently, or not at all, so it is hard to know what to lift next.' },
  { title: 'Scattered tools', text: 'Plans live in one app, notes in another and progress nowhere in particular.' },
  { title: 'Unsure beginners', text: 'New lifters often don’t know which exercises and routines to start with.' },
]

const STACK = [
  { name: 'React', role: 'Components, props, useState, useEffect and useContext' },
  { name: 'React Router', role: 'Nine pages, including two dynamic ones: /planner/:goalId and /exercises/:exerciseId' },
  { name: 'Tailwind CSS', role: 'Responsive styling from phone to desktop' },
  { name: 'Material UI icons', role: 'Icons for the timer, forms, features and contact details' },
  { name: 'CSS animations', role: 'Page transitions, scroll reveals, count-ups and the chart drawing in' },
  { name: 'fetch + JSON', role: 'Loads the exercise library, from a JSON file or the API' },
  { name: 'Node.js + Express', role: 'Backend API for exercises and contact messages' },
  { name: 'localStorage', role: 'Saves plans and workouts in the browser' },
]

export default function About() {
  return (
    <>
      <PageHeader title="About FitTrack">
        FitTrack is a fitness planning and progress tracking website, built as the project for CSCI426 Advanced Web Programming.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl font-black uppercase sm:text-5xl">Why we built it</h2>
            <p className="mt-4 max-w-md text-lg text-steel">
              Training works when it is planned and recorded. FitTrack puts both in one place, so you always know what
              today’s session is and what you lifted last time.
            </p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-lg border-2 border-rubber bg-rubber sm:grid-cols-2">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="bg-chalk p-6">
                <dt className="text-2xl font-extrabold uppercase font-display">{p.title}</dt>
                <dd className="mt-2 text-steel">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-chalk">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-4xl font-black uppercase sm:text-5xl">What it aims to do</h2>
          </div>
          <ul className="space-y-4 text-lg">
            <li className="border-l-4 border-plate-red pl-4">Let you choose a goal: muscle gain, fat loss or maintenance.</li>
            <li className="border-l-4 border-plate-blue pl-4">Suggest a weekly workout structure that fits that goal and your schedule.</li>
            <li className="border-l-4 border-plate-yellow pl-4">Record exercises, sets, reps and weights in seconds.</li>
            <li className="border-l-4 border-plate-green pl-4">Show your history and improvements so you stay motivated.</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-4xl font-black uppercase sm:text-5xl">How it’s built</h2>
        <div className="mt-8 overflow-hidden rounded-lg border-2 border-rubber">
          <table className="w-full text-left">
            <tbody>
              {STACK.map((s) => (
                <tr key={s.name} className="border-b border-line bg-chalk last:border-0">
                  <th scope="row" className="w-1/3 px-5 py-4 font-semibold">{s.name}</th>
                  <td className="px-5 py-4 text-steel">{s.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-6 rounded-lg bg-rubber p-8 text-chalk sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-chalk/70">Made by</p>
            <p className="font-display text-4xl font-black uppercase">Shadi Ali Hussein</p>
            <p className="text-chalk/70">Student ID 12331845</p>
          </div>
          <Link to="/contact" className="btn bg-chalk text-rubber hover:bg-white">Get in touch</Link>
        </div>
      </section>
    </>
  )
}
