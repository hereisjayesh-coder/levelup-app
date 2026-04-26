import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';
import Login from './pages/auth/Login';
import Onboarding from './pages/onboarding/Onboarding';
import Dashboard from './pages/Dashboard';
import DailyLog from './pages/DailyLog';
import TodaysWorkout from './pages/TodaysWorkout';
import FitnessProgress from './pages/FitnessProgress';
import SkillsRoadmap from './pages/SkillsRoadmap';
import SkillDetail from './pages/SkillDetail';
import CareerTracker from './pages/CareerTracker';
import './services/firebaseInit'; // Initialize Firebase

function App() {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="textSecondary">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/onboarding"
            element={
              user && !userProfile ? <Onboarding /> : <Navigate to="/dashboard" />
            }
          />

          {/* Protected routes */}
          {user && userProfile ? (
            <>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/daily-log" element={<DailyLog />} />
              <Route path="/workout" element={<TodaysWorkout />} />
              <Route path="/fitness/progress" element={<FitnessProgress />} />
              <Route path="/skills" element={<SkillsRoadmap />} />
              <Route path="/skills/:skillId" element={<SkillDetail />} />
              <Route path="/career" element={<CareerTracker />} />
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </>
          ) : (
            <>
              {/* Redirect unauthenticated users to login */}
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          )}
        </Routes>
      </BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#111F3D',
            color: '#fff',
            border: '1px solid #1E3A5F',
          },
          success: {
            iconTheme: {
              primary: '#F57F17',
              secondary: '#fff',
            },
          },
        }}
      />
    </>
  );
}

export default App;
