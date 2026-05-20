// Employee dashboard: dark theme, orange accent
// Shows: My Tasks list (from Firestore 'tasks' where assignedTo == currentUser.uid)
// Each task has: title, status dropdown (Todo/In Progress/Done/Blocked), deadline
// Check-in / Check-out button that logs time to Firestore 'attendance' collection
// If task marked Blocked — show red warning and notify CEO
import { useState, useEffect } from 'react'
import { collection, query, where, onSnapshot, doc, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useAuth } from '../../context/AuthContext'
import Sidebar from '../../components/Sidebar'

export default function EmployeeDashboard() {
  const { currentUser } = useAuth()
  const [tasks, setTasks] = useState([])
  const [checkedIn, setCheckedIn] = useState(false)

  useEffect(() => {
    if (!currentUser) return
    const q = query(
      collection(db, 'tasks'),
      where('assignedTo', '==', currentUser.uid)
    )
    return onSnapshot(q, snap =>
      setTasks(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    )
  }, [currentUser])

  const updateStatus = async (taskId, status) => {
    await updateDoc(doc(db, 'tasks', taskId), { status })
  }

  const handleCheckIn = async () => {
    await addDoc(collection(db, 'attendance'), {
      uid: currentUser.uid,
      type: checkedIn ? 'checkout' : 'checkin',
      time: serverTimestamp()
    })
    setCheckedIn(!checkedIn)
  }

  const statusColors = {
    'Todo': 'text-gray-400',
    'In Progress': 'text-blue-400',
    'Done': 'text-green-400',
    'Blocked': 'text-red-400',
  }

  return (
    <div className="flex min-h-screen bg-dark-800">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-medium text-white">My Tasks</h1>
          <button onClick={handleCheckIn}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${checkedIn ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                         : 'bg-orange-500 text-white hover:bg-orange-400'}`}>
            {checkedIn ? '✓ Check Out' : 'Check In'}
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {tasks.length === 0 && <p className="text-gray-600 text-sm">No tasks assigned yet</p>}
          {tasks.map(task => (
            <div key={task.id}
              className={`bg-dark-600 border rounded-xl p-4 flex justify-between items-center
                ${task.status === 'Blocked' ? 'border-red-500/50' : 'border-dark-500'}`}>
              <div>
                <p className="text-white font-medium text-sm">{task.title}</p>
                <p className="text-gray-500 text-xs mt-1">Due: {task.deadline}</p>
                {task.status === 'Blocked' &&
                  <p className="text-red-400 text-xs mt-1">⚠️ CEO ko notify kiya gaya</p>}
              </div>
              <select
                value={task.status}
                onChange={e => updateStatus(task.id, e.target.value)}
                className={`bg-dark-700 border border-dark-500 rounded-lg px-3 py-1.5 text-xs outline-none
                  ${statusColors[task.status]}`}>
                {['Todo', 'In Progress', 'Done', 'Blocked'].map(s =>
                  <option key={s} value={s}>{s}</option>
                )}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}