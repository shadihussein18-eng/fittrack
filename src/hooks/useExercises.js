import { useEffect, useState } from 'react'
import { getExercises } from '../api'

// Loads the exercise library once, the same way the course project loaded
// students with useEffect + fetch: keep the data, a loading flag and an error.
let cache = null

export default function useExercises() {
  const [exercises, setExercises] = useState(cache ?? [])
  const [loading, setLoading] = useState(!cache)
  const [error, setError] = useState('')

  useEffect(() => {
    if (cache) return
    getExercises()
      .then((data) => { cache = data; setExercises(data) })
      .catch(() => setError('The exercise library could not be loaded. Check your connection and reload the page.'))
      .finally(() => setLoading(false))
  }, [])

  return { exercises, loading, error }
}
