import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/auth/Login'
import CEODashboard from './pages/ceo/CEODashboard'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import HRDashboard from './pages/hr/HRDashboard'
import ClientPortal from './pages/client/ClientPortal'

function ProtectedRoute({ children, role }) {
  const { currentUser, userRole } = useAuth()
  if (!currentUser) return <Navigate to="/" />
  if (role && userRole !== role) return <Navigate to="/" />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/ceo" element={<ProtectedRoute role="ceo"><CEODashboard/></ProtectedRoute>} />
          <Route path="/employee" element={<ProtectedRoute role="employee"><EmployeeDashboard/></ProtectedRoute>} />
          <Route path="/hr" element={<ProtectedRoute role="hr"><HRDashboard/></ProtectedRoute>} />
          <Route path="/client" element={<ProtectedRoute role="client"><ClientPortal/></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}