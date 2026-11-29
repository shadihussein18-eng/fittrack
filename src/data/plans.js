// Training goals and the weekly plans the Workout Planner builds from them.

export const GOALS = [
  {
    id: 'muscle-gain',
    name: 'Muscle gain',
    color: 'plate-red',
    hex: '#c8322b',
    plate: '25',
    summary: 'Heavier weights, moderate reps, longer rests. Add a little weight every week.',
    reps: '6–10 reps',
    rest: '90–120 s rest',
    restSeconds: 120,
    cardio: 'Light cardio once a week',
  },
  {
    id: 'fat-loss',
    name: 'Fat loss',
    color: 'plate-yellow',
    hex: '#e9b824',
    plate: '15',
    summary: 'Full-body strength to keep muscle, plus conditioning to burn more energy.',
    reps: '10–15 reps',
    rest: '45–60 s rest',
    restSeconds: 60,
    cardio: 'Conditioning 2–3 times a week',
  },
  {
    id: 'maintenance',
    name: 'Maintenance',
    color: 'plate-green',
    hex: '#2a8253',
    plate: '10',
    summary: 'Balanced training that keeps you strong and fit with time to recover.',
    reps: '8–12 reps',
    rest: '60–90 s rest',
    restSeconds: 90,
    cardio: 'Cardio twice a week',
  },
]

export const LEVELS = [
  { id: 'beginner', name: 'Beginner', note: 'New to the gym or back after a long break' },
  { id: 'intermediate', name: 'Intermediate', note: 'Training regularly for 6 months or more' },
]

export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// Training days used for each "days per week" option (indexes into DAY_NAMES).
const SCHEDULE = { 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5] }

const ex = (name, sets, reps, muscle) => ({ name, sets, reps, muscle })

// Session templates. Reps come from the goal, so templates keep only the default.
const SESSIONS = {
  fullA: { title: 'Full body A', focus: 'Squat, push, pull', exercises: [
    ex('Barbell back squat', 3, '8', 'Legs'), ex('Bench press', 3, '8', 'Chest'),
    ex('Bent-over row', 3, '10', 'Back'), ex('Plank', 3, '40 s', 'Core')] },
  fullB: { title: 'Full body B', focus: 'Hinge, press, pull', exercises: [
    ex('Romanian deadlift', 3, '10', 'Hamstrings'), ex('Overhead press', 3, '8', 'Shoulders'),
    ex('Lat pulldown', 3, '10', 'Back'), ex('Walking lunge', 2, '12', 'Legs')] },
  fullC: { title: 'Full body C', focus: 'Legs and arms', exercises: [
    ex('Goblet squat', 3, '12', 'Legs'), ex('Incline dumbbell press', 3, '10', 'Chest'),
    ex('Seated cable row', 3, '12', 'Back'), ex('Dumbbell curl', 2, '12', 'Arms')] },
  upper: { title: 'Upper body', focus: 'Chest, back, shoulders', exercises: [
    ex('Bench press', 4, '8', 'Chest'), ex('Pull-up', 4, '6', 'Back'),
    ex('Overhead press', 3, '8', 'Shoulders'), ex('Seated cable row', 3, '10', 'Back'),
    ex('Triceps pushdown', 3, '12', 'Arms')] },
  lower: { title: 'Lower body', focus: 'Quads, glutes, hamstrings', exercises: [
    ex('Barbell back squat', 4, '6', 'Legs'), ex('Romanian deadlift', 3, '8', 'Hamstrings'),
    ex('Leg press', 3, '10', 'Legs'), ex('Standing calf raise', 3, '15', 'Calves'),
    ex('Hanging knee raise', 3, '12', 'Core')] },
  push: { title: 'Push', focus: 'Chest, shoulders, triceps', exercises: [
    ex('Bench press', 4, '6', 'Chest'), ex('Incline dumbbell press', 3, '10', 'Chest'),
    ex('Lateral raise', 3, '15', 'Shoulders'), ex('Triceps pushdown', 3, '12', 'Arms')] },
  pull: { title: 'Pull', focus: 'Back and biceps', exercises: [
    ex('Deadlift', 3, '5', 'Back'), ex('Pull-up', 4, '6', 'Back'),
    ex('Bent-over row', 3, '8', 'Back'), ex('Dumbbell curl', 3, '12', 'Arms')] },
  legs: { title: 'Legs', focus: 'Quads, glutes, calves', exercises: [
    ex('Barbell back squat', 4, '6', 'Legs'), ex('Leg press', 3, '10', 'Legs'),
    ex('Leg curl', 3, '12', 'Hamstrings'), ex('Standing calf raise', 4, '15', 'Calves')] },
  conditioning: { title: 'Conditioning', focus: 'Intervals and core', exercises: [
    ex('Rowing machine intervals', 6, '1 min hard / 1 min easy', 'Cardio'),
    ex('Kettlebell swing', 4, '15', 'Hips'), ex('Mountain climbers', 3, '30 s', 'Core'),
    ex('Incline treadmill walk', 1, '15 min', 'Cardio')] },
  cardio: { title: 'Steady cardio', focus: 'Easy pace, 30–40 min', exercises: [
    ex('Cycling or brisk walk', 1, '30–40 min', 'Cardio'), ex('Mobility routine', 1, '10 min', 'Mobility')] },
}

// Which sessions fill each week, per goal and number of training days.
const SPLITS = {
  'muscle-gain': {
    3: ['fullA', 'fullB', 'fullC'],
    4: ['upper', 'lower', 'upper', 'lower'],
    5: ['push', 'pull', 'legs', 'upper', 'lower'],
  },
  'fat-loss': {
    3: ['fullA', 'conditioning', 'fullB'],
    4: ['fullA', 'conditioning', 'fullB', 'conditioning'],
    5: ['fullA', 'conditioning', 'fullB', 'conditioning', 'fullC'],
  },
  maintenance: {
    3: ['fullA', 'fullB', 'cardio'],
    4: ['upper', 'lower', 'cardio', 'fullC'],
    5: ['upper', 'lower', 'cardio', 'fullA', 'cardio'],
  },
}

const GOAL_REPS = { 'muscle-gain': null, 'fat-loss': '12–15', maintenance: '10–12' }

export function getGoal(id) {
  return GOALS.find((g) => g.id === id)
}

/** Build a 7-day week for a goal, level and number of training days. */
export function buildWeek(goalId, days = 3, level = 'beginner') {
  const split = SPLITS[goalId]?.[days]
  if (!split) return null
  const trainingDays = SCHEDULE[days]
  return DAY_NAMES.map((day, i) => {
    const slot = trainingDays.indexOf(i)
    if (slot === -1) return { day, rest: true }
    const session = SESSIONS[split[slot]]
    const exercises = session.exercises.map((e) => {
      const isStrength = /^\d+$/.test(e.reps)
      return {
        ...e,
        // beginners do one set less on strength work
        sets: level === 'beginner' && isStrength && e.sets > 2 ? e.sets - 1 : e.sets,
        reps: isStrength && GOAL_REPS[goalId] ? GOAL_REPS[goalId] : e.reps,
      }
    })
    return { day, rest: false, key: split[slot], ...session, exercises }
  })
}

/** Every exercise name in the library, for the log form's suggestions. */
export const EXERCISE_NAMES = [...new Set(Object.values(SESSIONS).flatMap((s) => s.exercises.map((e) => e.name)))].sort()

/** URL-friendly id for an exercise name, matching public/data/exercises.json. */
export const exerciseId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Which goals use an exercise somewhere in their plans. */
export function goalsUsing(name) {
  return GOALS.filter((g) =>
    Object.values(SPLITS[g.id]).some((split) => split.some((key) => SESSIONS[key].exercises.some((e) => e.name === name))),
  )
}
