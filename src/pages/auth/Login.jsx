// Login page : dark background, orange accents, centered form with email and password fields, sign in button
// email + password form, Firebase signInWithEmailAndPassword
// on success redirect based on userRole: ceo→/ceo, employee→/employee, hr→/hr, client→/client  
import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../firebase/config'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { userRole } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
  e.preventDefault()
  try {
    const result = await signInWithEmailAndPassword(auth, email, password)
    // Firestore se role directly fetch karo
    const snap = await getDoc(doc(db, 'users', result.user.uid))
    const role = snap.data()?.role
    if (role === 'ceo') navigate('/ceo')
    else if (role === 'employee') navigate('/employee')
    else if (role === 'hr') navigate('/hr')
    else if (role === 'client') navigate('/client')
  } catch (err) {
    setError('Login failed. Check email and password.')
  }
}

  return (
    <div className="min-h-screen bg-dark-800 flex items-center justify-center">
      <div className="bg-dark-600 border border-dark-500 rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-medium text-white mb-2">SoftHouse OS</h1>
        <p className="text-gray-500 text-sm mb-6">Sign in to your workspace</p>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)}
            className="bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-orange-500" />
          <input type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)}
            className="bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white text-sm outline-none focus:border-orange-500" />
          <button type="submit"
            className="bg-orange-500 hover:bg-orange-400 text-white rounded-lg py-3 text-sm font-medium transition-colors">
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}   