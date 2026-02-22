import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ActivityLogPage from './pages/ActivityLog';
import Counseling from './pages/Counseling';
import Groups from './pages/Groups';
import SpecialCases from './pages/SpecialCases';
import Parents from './pages/Parents';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import ManageUsers from './pages/ManageUsers';
import ManageSchools from './pages/ManageSchools';

import { AuthProvider } from './context/AuthContext';

import LandingPage from './pages/LandingPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="activities" element={<ActivityLogPage />} />
            <Route path="counseling" element={<Counseling />} />
            <Route path="groups" element={<Groups />} />
            <Route path="special-cases" element={<SpecialCases />} />
            <Route path="parents" element={<Parents />} />
            <Route path="reports" element={<Reports />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="schools" element={<ManageSchools />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
