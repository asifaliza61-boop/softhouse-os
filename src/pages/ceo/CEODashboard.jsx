// CEO main dashboard: sidebar + main content
// Shows 3 stat cards: Active Projects, Overdue Tasks, Pending Payments
// Shows projects table: name, status pill, progress bar, deadline
// Shows alert if any task is blocked
import { useState, useEffect } from 'react'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../../firebase/config'
import Sidebar from '../../components/Sidebar'
import StatCard from '../../components/StatCard'

const statusColors = {
  'On Track': 'bg-green-500/10 text-green-400',
  'At Risk': 'bg-orange-500/10 text-orange-400',
  'Delayed': 'bg-red-500/10 text-red-400',
}

export default function CEODashboard() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'projects'), snap => {
      setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return unsub
  }, [])

  const overdue = projects.filter(p => p.status === 'Delayed').length
  const blocked = projects.filter(p => p.blocked)

  return (
    <div className="flex min-h-screen bg-dark-800">
      <Sidebar />
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-medium text-white">CEO Overview</h1>
          <button className="bg-orange-500 hover:bg-orange-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            + New Project
          </button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard title="Active Projects" value={projects.length} badge="Live" badgeColor="green" />
          <StatCard title="Overdue Tasks" value={overdue} badge="Needs attention" badgeColor="red" />
          <StatCard title="Pending Payments" value="Rs.0" badge="Check invoices" badgeColor="orange" />
        </div>

        {/* Blocked Alert */}
        {blocked.length > 0 && (
          <div className="bg-dark-600 border-l-4 border-orange-500 rounded-lg p-3 mb-4 text-sm text-gray-300">
            ⚠️ {blocked.length} task(s) are blocked — immediate attention needed
          </div>
        )}

        {/* Projects Table */}
        <div className="bg-dark-600 border border-dark-500 rounded-xl overflow-hidden">
          <div className="grid grid-cols-4 gap-4 px-4 py-3 border-b border-dark-500 text-xs text-gray-500">
            <span>Project</span><span>Status</span><span>Progress</span><span>Deadline</span>
          </div>
          {projects.length === 0 && (
            <p className="text-center text-gray-600 py-8 text-sm">No projects yet — add one!</p>
          )}
          {projects.map(p => (
            <div key={p.id} className="grid grid-cols-4 gap-4 px-4 py-3 border-b border-dark-500/50 items-center text-sm">
              <span className="text-white font-medium">{p.name}</span>
              <span><span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[p.status]}`}>{p.status}</span></span>
              <div>
                <div className="h-1 bg-dark-500 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: `${p.progress || 0}%` }} />
                </div>
                <span className="text-xs text-gray-600">{p.progress || 0}%</span>
              </div>
              <span className="text-gray-400">{p.deadline}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}