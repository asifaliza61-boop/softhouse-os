// Dark sidebar with orange active state
// Icons: Dashboard, Projects, Employees, HR, Clients, Invoices, Settings
// Shows company logo "SH" in orange circle at top
// signOut button at bottom
import { useNavigate, useLocation } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/config'

const links = [
  { label: 'Dashboard', path: '/ceo', icon: '📊' },
  { label: 'Projects', path: '/ceo/projects', icon: '🗂️' },
  { label: 'Employees', path: '/ceo/employees', icon: '👥' },
  { label: 'HR', path: '/hr', icon: '📋' },
  { label: 'Clients', path: '/ceo/clients', icon: '🤝' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="w-16 min-h-screen bg-dark-700 border-r border-dark-500 flex flex-col items-center py-4 gap-4">
      {/* Logo */}
      <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold text-sm mb-2">
        SH
      </div>
      {links.map(link => (
        <button key={link.path}
          onClick={() => navigate(link.path)}
          title={link.label}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all
            ${location.pathname === link.path
              ? 'bg-orange-500 shadow-lg'
              : 'opacity-40 hover:opacity-80 hover:bg-dark-600'}`}>
          {link.icon}
        </button>
      ))}
      <button
        onClick={() => signOut(auth)}
        className="mt-auto w-10 h-10 rounded-xl flex items-center justify-center text-lg opacity-40 hover:opacity-80"
        title="Sign Out">
        🚪
      </button>
    </div>
  )
}