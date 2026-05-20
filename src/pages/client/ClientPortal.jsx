// Client portal: minimal dark UI, orange accent
// Shows: project progress with milestone list
// Each milestone: title, done/pending status
// Feedback box: textarea + submit button saves to Firestore 'feedback'
// No sidebar — clients see only their project
import { useState, useEffect } from 'react'
import { collection, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useAuth } from '../../context/AuthContext'

export default function ClientPortal() {
  const { currentUser } = useAuth()
  const [milestones, setMilestones] = useState([])
  const [feedback, setFeedback] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => {
    return onSnapshot(collection(db, 'milestones'), s =>
      setMilestones(s.docs.map(d => ({ id: d.id, ...d.data() }))))
  }, [])

  const done = milestones.filter(m => m.done).length
  const progress = milestones.length ? Math.round((done / milestones.length) * 100) : 0

  const submitFeedback = async () => {
    if (!feedback.trim()) return
    await addDoc(collection(db, 'feedback'), {
      uid: currentUser.uid, text: feedback, createdAt: serverTimestamp()
    })
    setFeedback('')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className="min-h-screen bg-dark-800 p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">SH</div>
        <h1 className="text-xl font-medium text-white">Your Project Status</h1>
      </div>

      {/* Progress */}
      <div className="bg-dark-600 border border-dark-500 rounded-xl p-5 mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-white text-sm font-medium">Overall Progress</span>
          <span className="text-orange-400 text-sm font-medium">{progress}%</span>
        </div>
        <div className="h-2 bg-dark-500 rounded-full overflow-hidden">
          <div className="h-full bg-orange-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-4 flex flex-col gap-2">
          {milestones.map(m => (
            <div key={m.id} className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
                ${m.done ? 'bg-orange-500 border-orange-500' : 'border-dark-400'}`}>
                {m.done && <span className="text-white text-xs">✓</span>}
              </div>
              <p className={`text-sm ${m.done ? 'text-gray-400 line-through' : 'text-white'}`}>{m.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback */}
      <div className="bg-dark-600 border border-dark-500 rounded-xl p-5">
        <h2 className="text-sm font-medium text-white mb-3">Send Feedback</h2>
        <textarea value={feedback} onChange={e => setFeedback(e.target.value)}
          placeholder="Apna feedback ya concern yahan likho..."
          className="w-full bg-dark-700 border border-dark-500 rounded-lg p-3 text-sm text-white outline-none focus:border-orange-500 resize-none h-24" />
        <button onClick={submitFeedback}
          className="mt-2 bg-orange-500 hover:bg-orange-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          {sent ? '✓ Bhej diya!' : 'Submit Feedback'}
        </button>
      </div>
    </div>
  )
}