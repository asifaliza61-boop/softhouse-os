import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCp2hDrbSkI4tencO_Jl_FunTootaN8tTo",
  authDomain: "softhouse-os.firebaseapp.com",
  projectId: "softhouse-os",
  storageBucket: "softhouse-os.firebasestorage.app",
  messagingSenderId: "390020560471",
  appId: "1:390020560471:web:fc5b721cb91f9fca199512"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export default app