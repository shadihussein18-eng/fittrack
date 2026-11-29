import { useState } from 'react'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import ScheduleIcon from '@mui/icons-material/Schedule'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PageHeader from '../Components/PageHeader'
import { hasBackend, sendMessage } from '../api'

const TOPICS = ['General question', 'Help with my plan', 'Report a problem', 'Suggest a feature']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  const errors = {
    name: !form.name.trim() && 'Enter your name.',
    email: !EMAIL_RE.test(form.email) && 'Enter an email address like name@example.com.',
    message: form.message.trim().length < 10 && 'Write at least 10 characters so we can help.',
  }
  const show = (k) => touched[k] && errors[k]

  // One change handler for every field, as in class: the input's name picks the key.
  const handleChange = (e) => {
    const n = e.target.name
    const v = e.target.value
    setForm({ ...form, [n]: v })
  }
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (errors.name || errors.email || errors.message) return
    setSending(true)
    setSendError('')
    try {
      await sendMessage(form) // POSTs to the Express backend when it's configured
      setSent(true)
    } catch {
      setSendError('Your message could not be sent. Check your connection and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHeader title="Contact">Questions about your plan, a bug to report or an idea for FitTrack? Send us a message.</PageHeader>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_1.5fr]">
        <aside className="space-y-8">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold uppercase"><EmailOutlinedIcon /> Email</h2>
            <a href="mailto:support@fittrack.app" className="text-lg text-plate-blue underline underline-offset-4">support@fittrack.app</a>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold uppercase"><PlaceOutlinedIcon /> Where we are</h2>
            <p className="text-lg text-steel">Department of Computer Science and Information Technology</p>
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold uppercase"><ScheduleIcon /> Reply time</h2>
            <p className="text-lg text-steel">Within two working days.</p>
          </div>
        </aside>

        {sent ? (
          <div role="status" className="drop-in rounded-lg border-2 border-plate-green bg-chalk p-8">
            <CheckCircleIcon className="text-plate-green" sx={{ fontSize: 48 }} />
            <h2 className="mt-2 text-4xl font-black uppercase">{hasBackend ? 'Message sent' : 'Message saved'}</h2>
            <p className="mt-3 text-lg text-steel">
              {hasBackend ? (
                <>Thanks, {form.name.trim().split(' ')[0]}. We’ll reply to <strong className="text-rubber">{form.email}</strong> within two working days.</>
              ) : (
                <>Thanks, {form.name.trim().split(' ')[0]}. This demo site has no server yet, so your message is saved in this browser only. To reach us now, email <strong className="text-rubber">support@fittrack.app</strong>.</>
              )}
            </p>
            <button
              className="btn-ghost mt-6"
              onClick={() => { setForm({ name: '', email: '', topic: TOPICS[0], message: '' }); setTouched({}); setSent(false) }}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-lg border-2 border-rubber bg-chalk p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="label">Name</label>
                <input id="name" className="field" autoComplete="name" value={form.name} name="name" onChange={handleChange} onBlur={handleBlur} aria-invalid={!!show('name')} />
                {show('name') && <p className="mt-1.5 text-sm font-medium text-plate-red">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input id="email" type="email" className="field" autoComplete="email" value={form.email} name="email" onChange={handleChange} onBlur={handleBlur} aria-invalid={!!show('email')} />
                {show('email') && <p className="mt-1.5 text-sm font-medium text-plate-red">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="topic" className="label">Topic</label>
              <select id="topic" className="field" value={form.topic} name="topic" onChange={handleChange}>
                {TOPICS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="label">Message</label>
              <textarea id="message" rows="6" className="field" value={form.message} name="message" onChange={handleChange} onBlur={handleBlur} aria-invalid={!!show('message')} />
              {show('message') && <p className="mt-1.5 text-sm font-medium text-plate-red">{errors.message}</p>}
            </div>
            {sendError && <p role="alert" className="text-sm font-medium text-plate-red">{sendError}</p>}
            <button type="submit" className="btn-primary" disabled={sending}>
              {sending ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </>
  )
}
