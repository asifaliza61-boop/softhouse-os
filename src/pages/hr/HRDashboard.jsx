// HR Panel: dark theme orange accent
// Two sections:
// 1. Leave Requests — from Firestore 'leaves' collection, approve/reject buttons
// 2. Salary Tracker — list of employees with salary, paid/unpaid status toggle
import { useState, useEffect } from 'react'
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import Sidebar from '../../components/Sidebar'

export default function HRDashboard() {
  const [leaves, setLeaves] = useState([])
  const [salaries, setSalaries] = useState([])

  useEffect(() => {
    const u1 = onSnapshot(collection(db, 'leaves'), s =>
      setLeaves(s.docs.map(d => ({ id: d.id, ...d.data() }))))
    const u2 = onSnapshot(collection(db, 'salaries'), s =>
      setSalaries(s.docs.map(d => ({ id: d.id, ...d.data() }))))
    return () => { u1(); u2() }
  }, [])

  const updateLeave = (id, status) =>
    updateDoc(doc(db, 'leaves', id), { status })

  const toggleSalary = (id, paid) =>
    updateDoc(doc(db, 'salaries', id), { paid: !paid })

  return (
    <div className="flex min-h-screen bg-dark-800">
      <Sidebar />
      <div className="flex-1 p-6 flex flex-col gap-6">
        <h1 className="text-xl font-medium text-white">HR Panel</h1>

        {/* Leave Requests */}
        <div className="bg-dark-600 border border-dark-500 rounded-xl p-4">
          <h2 className="text-sm font-medium text-white mb-3">Leave Requests</h2>
          {leaves.length === 0 && <p className="text-gray-600 text-sm">No pending leaves</p>}
          {leaves.map(l => (
            <div key={l.id} className="flex justify-between items-center py-2 border-b border-dark-500 last:border-0">
              <div>
                <p className="text-white text-sm">{l.name}</p>
                <p className="text-gray-500 text-xs">{l.from} → {l.to} · {l.reason}</p>
              </div>
              {l.status === 'pending' ? (
                <div className="flex gap-2">
                  <button onClick={() => updateLeave(l.id, 'approved')}
                    className="text-xs px-3 py-1 bg-green-500/10 text-green-400 rounded-lg">Approve</button>
                  <button onClick={() => updateLeave(l.id, 'rejected')}
                    className="text-xs px-3 py-1 bg-red-500/10 text-red-400 rounded-lg">Reject</button>
                </div>
              ) : (
                <span className={`text-xs px-2 py-1 rounded-lg
                  ${l.status === 'approved' ? 'text-green-400 bg-green-500/10' : 'text-red-400 bg-red-500/10'}`}>
                  {l.status}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Salary Tracker */}
        <div className="bg-dark-600 border border-dark-500 rounded-xl p-4">
          <h2 className="text-sm font-medium text-white mb-3">Salary Tracker</h2>
          {salaries.map(s => (
            <div key={s.id} className="flex justify-between items-center py-2 border-b border-dark-500 last:border-0">
              <div>
                <p className="text-white text-sm">{s.name}</p>
                <p className="text-gray-500 text-xs">Rs. {s.amount?.toLocaleString()}</p>
              </div>
              <button onClick={() => toggleSalary(s.id, s.paid)}
                className={`text-xs px-3 py-1 rounded-lg transition-colors
                  ${s.paid ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                {s.paid ? '✓ Paid' : 'Mark Paid'}
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}