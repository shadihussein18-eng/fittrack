// All network calls live here.
// Without REACT_APP_API_URL the site works fully static (for InfinityFree):
//   - exercises come from /data/exercises.json
//   - contact messages are kept in this browser
// With REACT_APP_API_URL=http://localhost:5000 it talks to the Express backend in /backend.

const API_URL = process.env.REACT_APP_API_URL
export const hasBackend = Boolean(API_URL)

export async function getExercises() {
  const url = hasBackend ? `${API_URL}/api/exercises` : `${process.env.PUBLIC_URL}/data/exercises.json`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export async function sendMessage(message) {
  if (hasBackend) {
    const res = await fetch(`${API_URL}/api/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    })
    if (!res.ok) throw new Error((await res.json()).error ?? 'Could not send message')
    return res.json()
  }
  // static hosting: keep the message in localStorage
  const saved = JSON.parse(localStorage.getItem('fittrack:messages') ?? '[]')
  const created = { id: Date.now(), ...message }
  localStorage.setItem('fittrack:messages', JSON.stringify([...saved, created]))
  return created
}
