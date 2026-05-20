import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/auth/Login'
import CEODashboard from './pages/ceo/CEODashboard'

// Placeholder pages — Step 4 mein real banenge
const CEO = () => <div className="text-white p-8">CEO Dashboard — Coming Step 4</div>
const Employee = () => <div className="text-white p-8">Employee View — Coming Step 4</div>
const HR = () => <div className="text-white p-8">HR Panel — Coming Step 4</div>
const Client = () => <div className="text-white p-8">Client Portal — Coming Step 4</div>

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
          <Route path="/ceo" element={<ProtectedRoute role="ceo"><CEODashboard /></ProtectedRoute>}/>
          {/* <Route path="/ceo" element={<ProtectedRoute role="ceo"><CEO /></ProtectedRoute>} /> */}
          <Route path="/employee" element={<ProtectedRoute role="employee"><Employee /></ProtectedRoute>} />
          <Route path="/hr" element={<ProtectedRoute role="hr"><HR /></ProtectedRoute>} />
          <Route path="/client" element={<ProtectedRoute role="client"><Client /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}