import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DashboardLayout, PublicLayout } from './components/Layouts';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import SurveyForm from './pages/SurveyForm';
import Surveys from './pages/Surveys';
import StreetLights from './pages/StreetLights';
import ReportForm from './pages/ReportForm';
import Complaints from './pages/Complaints';
import LocationMap from './pages/LocationMap';
import SolarGuide from './pages/SolarGuide';
import Analytics from './pages/Analytics';
import ProjectInfo from './pages/ProjectInfo';
import Activities from './pages/Activities';
import Login from './pages/Login';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/survey" element={<SurveyForm />} />
            <Route path="/report" element={<ReportForm />} />
            <Route path="/solar" element={<SolarGuide />} />
            <Route path="/project" element={<ProjectInfo />} />
            <Route path="/login" element={<Login />} />
          </Route>

          <Route
            element={
              <ProtectedRoute roles={['Admin', 'Student']}>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/surveys" element={<Surveys />} />
            <Route path="/streetlights" element={<StreetLights />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/map" element={<LocationMap />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/activities" element={<Activities />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
