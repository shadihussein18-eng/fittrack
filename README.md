# FitTrack

A fitness planning and progress tracking website, built with React (Create React App) for
CSCI426 Advanced Web Programming, Project Phase 1.

## Start the project

You need Node.js (LTS) installed.

```bash
npm install
npm start
```

The site opens at http://localhost:3000. Stop it with `Ctrl + C`.

## Run with the backend (optional)

The site works without the backend. To use the Express API, open a second terminal:

```bash
cd backend
npm install
npm start          # http://localhost:5000
```

Then create a file named `.env.local` in the project root containing:

```
REACT_APP_API_URL=http://localhost:5000
```

and restart `npm start`. The exercise library now loads from the API, and contact messages are saved in `backend/Messages.json`.

Without `REACT_APP_API_URL`, exercises load from `public/data/exercises.json` and contact messages are kept in the browser.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About the project |
| `/features` | Features |
| `/contact` | Contact form |
| `/planner` | Workout planner: choose goal, days per week and level |
| `/planner/:goalId?days=4&level=beginner` | **Dynamic page**: weekly plan built from the URL |
| `/exercises` | Exercise library: search and filter, loaded with `fetch` |
| `/exercises/:exerciseId` | **Dynamic page**: one exercise with form tips and your best |
| `/log` | Log exercises, sets, reps and weights, with a rest timer |
| `/progress` | History, personal records and a progress chart |

## Course concepts used (and where)

| Concept from class | Where in FitTrack |
| --- | --- |
| `BrowserRouter`, `Routes`, `Route Component={...}`, `Link` | `src/App.js`, `src/Components/NavBar.js` |
| NavBar and Footer around the routes | `src/App.js`, `src/Components/NavBar.js`, `src/Components/Footer.js` |
| Route params | `src/pages/PlanDetail.js` (`useParams`, `useSearchParams`), `src/pages/ExerciseDetail.js` |
| `useState` + props (the `Hook1` counter) | `src/Components/RestTimer.js`: `startValue` prop, decrease / increase / reset |
| `useEffect` + `fetch` (the students list) | `src/hooks/useExercises.js`, `src/api.js` |
| `createContext` / `useContext` (`StudentContext`) | `src/context/WorkoutContext.js` |
| JSON data + `filter` / `sort` / `map` (`GradeReport`) | `src/pages/Exercises.js`, personal records in `src/pages/Progress.js` |
| One `handleChange` with `[e.target.name]` | `src/pages/Contact.js` |
| Express + cors + JSON file storage | `backend/index.js` (`GET /api/exercises`, `GET /api/exercises/:id`, `GET`/`POST /api/messages`) |
| Material UI icons (`@mui/icons-material`) | Rest timer, log, contact, features, exercise library |
| CSS files in `src/styles/` | `src/styles/animations.css` |

## Animations

All in `src/styles/animations.css`: page transitions, the hero headline and barbell loading
(tap plates to change the weight), scroll reveals, count-up numbers, the progress chart drawing in,
record bars growing, the rest-timer ring, and a flash on newly saved entries.
They are turned off for visitors who set "reduce motion" on their device.

## Deploy to InfinityFree

```bash
npm run build
```

Upload **everything inside the `build` folder** (including the hidden `.htaccess` file) to `htdocs`
in the InfinityFree File Manager or over FTP. The `.htaccess` file sends every URL to `index.html`,
so links like `/planner/fat-loss` keep working after a refresh.

## Project structure

```
public/
  index.html, favicon.svg, og-image.png, .htaccess
  data/exercises.json      exercise library
src/
  index.js                 entry point
  App.js                   router: NavBar, Routes, Footer
  index.css                Tailwind CSS
  styles/animations.css    animations
  api.js                   fetch calls (JSON file or Express API)
  context/WorkoutContext.js  saved plan and workout log (localStorage)
  data/plans.js            goals, session templates, buildWeek()
  hooks/                   useExercises (fetch), useInView (scroll reveal)
  Components/              NavBar, Footer, Barbell, RestTimer, Reveal, CountUp, PlateDot, PageHeader, ScrollToTop
  pages/                   Home, About, Features, Contact, Planner, PlanDetail, Exercises,
                           ExerciseDetail, Log, Progress, NotFound
tailwind.config.js         colours and fonts
backend/                   Express API (index.js, Messages.json)
```

## Tech

React 18, Create React App (react-scripts 5), React Router 6, Tailwind CSS 3, Material UI icons.
Backend: Node.js, Express.

Note: `typescript` 4 is listed in devDependencies on purpose. Without it, npm installs a newer
TypeScript that breaks `react-scripts` 5 builds.
