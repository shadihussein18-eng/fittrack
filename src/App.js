import './App.css';
import NavBar from './Components/NavBar';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Planner from './pages/Planner';
import PlanDetail from './pages/PlanDetail';
import Exercises from './pages/Exercises';
import ExerciseDetail from './pages/ExerciseDetail';
import Log from './pages/Log';
import Progress from './pages/Progress';
import NotFound from './pages/NotFound';
import { WorkoutProvider } from './context/WorkoutContext';
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from 'react-router-dom';

// HashRouter is only used for the online preview build; normal hosting uses BrowserRouter.
const Router = process.env.REACT_APP_HASH_ROUTER === 'true' ? HashRouter : BrowserRouter;

// Keying the routes by the URL replays the page-enter animation on every page change.
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <main id="main" key={location.pathname} className="page-enter flex-1">
      <Routes location={location}>
        <Route path="/" Component={Home} />
        <Route path="/about" Component={About} />
        <Route path="/features" Component={Features} />
        <Route path="/contact" Component={Contact} />
        <Route path="/planner" Component={Planner} />
        {/* dynamic page: /planner/fat-loss?days=4&level=beginner */}
        <Route path="/planner/:goalId" Component={PlanDetail} />
        <Route path="/exercises" Component={Exercises} />
        {/* dynamic page: /exercises/bench-press */}
        <Route path="/exercises/:exerciseId" Component={ExerciseDetail} />
        <Route path="/log" Component={Log} />
        <Route path="/progress" Component={Progress} />
        <Route path="*" Component={NotFound} />
      </Routes>
    </main>
  );
}

function App() {
  return (
    <WorkoutProvider>
      <Router>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <NavBar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </Router>
    </WorkoutProvider>
  );
}

export default App;
