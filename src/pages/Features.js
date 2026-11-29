import { Link } from 'react-router-dom'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import EditNoteIcon from '@mui/icons-material/EditNote'
import ShowChartIcon from '@mui/icons-material/ShowChart'
import SmartphoneIcon from '@mui/icons-material/Smartphone'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined'
import PageHeader from '../Components/PageHeader'
import Reveal from '../Components/Reveal'
import Barbell from '../Components/Barbell'

const FEATURES = [
  {
    title: 'Goal-based workout planner',
    text: 'Pick muscle gain, fat loss or maintenance, choose 3, 4 or 5 training days and your level. FitTrack lays out the whole week, including rest days.',
    detail: ['Full-body, upper/lower and push/pull/legs splits', 'Sets and reps matched to your goal', 'Fewer sets for beginners'],
    to: '/planner', cta: 'Build a plan', color: 'bg-plate-red', Icon: FitnessCenterIcon,
  },
  {
    title: 'Fast workout log',
    text: 'Record the exercise, then the reps and weight for each set. Start from your plan’s session and tick exercises off as you go.',
    detail: ['Exercise suggestions as you type', 'New sets copy the previous one', 'Notes for how a session felt'],
    to: '/log', cta: 'Log a workout', color: 'bg-plate-blue', Icon: EditNoteIcon,
  },
  {
    title: 'Progress you can see',
    text: 'Every entry goes into your history. Choose an exercise to see your best weight per session on a chart, with your personal best beside it.',
    detail: ['Workout history grouped by day', 'Personal bests per exercise', 'Weekly sets and total kg lifted'],
    to: '/progress', cta: 'See progress', color: 'bg-plate-yellow', Icon: ShowChartIcon,
  },
  {
    title: 'Exercise library',
    text: 'Not sure how to do a Romanian deadlift? Every exercise in the plans has its own page with the muscles it works, the equipment and three form tips.',
    detail: ['Search and filter by muscle or level', 'Form tips for every exercise', 'Your best weight on each page'],
    to: '/exercises', cta: 'Browse exercises', color: 'bg-plate-red', Icon: MenuBookIcon,
  },
  {
    title: 'Rest timer',
    text: 'The timer starts at the right rest for your goal: two minutes for muscle gain, one for fat loss. Adjust it in 15-second steps.',
    detail: ['Rest length matched to your goal', 'Start, pause and reset', 'Vibrates on phones when rest is over'],
    to: '/log', cta: 'Try the timer', color: 'bg-plate-blue', Icon: TimerOutlinedIcon,
  },
  {
    title: 'Works on any screen',
    text: 'Plan at your desk, log on your phone between sets. The layout adapts to the screen, and your data stays saved in your browser.',
    detail: ['Responsive from phone to desktop', 'Keyboard and screen-reader friendly', 'No account needed'],
    to: '/', cta: 'Back to home', color: 'bg-plate-green', Icon: SmartphoneIcon,
  },
]

export default function Features() {
  return (
    <>
      <PageHeader title="Features">
        Workout planning and progress tracking in one place. Here is what FitTrack does for you.
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="space-y-6">
          {FEATURES.map((f, i) => (
            <Reveal as="article" index={i % 2} key={f.title} className="grid overflow-hidden rounded-lg border-2 border-rubber bg-chalk md:grid-cols-[0.6rem_1.3fr_1fr]">
              <div className={`${f.color} h-2 md:h-auto`} aria-hidden="true" />
              <div className="p-6 sm:p-8">
                <f.Icon sx={{ fontSize: 36 }} />
                <h2 className="mt-3 text-4xl font-black uppercase">{f.title}</h2>
                <p className="mt-3 max-w-xl text-steel">{f.text}</p>
                <Link to={f.to} className="mt-5 inline-block font-semibold text-plate-blue underline underline-offset-4">{f.cta}</Link>
              </div>
              <ul className="space-y-3 border-t border-line p-6 sm:p-8 md:border-l md:border-t-0">
                {f.detail.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="mt-2 h-0.5 w-4 shrink-0 bg-rubber" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-lg bg-rubber px-6 pb-8 pt-10 text-chalk">
          <h2 className="text-center text-4xl font-black uppercase sm:text-5xl">Ready to load the bar?</h2>
          <div className="mt-6 flex justify-center">
            <Link to="/planner" className="btn bg-chalk text-rubber hover:bg-white">Build my plan</Link>
          </div>
          <Barbell animate={false} compact className="mx-auto mt-6 max-w-3xl" />
        </div>
      </div>
    </>
  )
}
