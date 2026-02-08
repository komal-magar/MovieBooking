import { createContext, useContext, useState, useEffect } from 'react'
import { auth } from '../config/firebase'
import { onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup, setPersistence, browserSessionPersistence } from 'firebase/auth'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const loginWithGoogle = async () => {
    // Set session persistence to avoid cached credentials
    await setPersistence(auth, browserSessionPersistence)
    const provider = new GoogleAuthProvider()
    // Allow user to select account
    provider.setCustomParameters({
      prompt: 'select_account'
    })
    return signInWithPopup(auth, provider)
  }

  const logout = async () => {
    try {
      await signOut(auth)
      // Clear any cached user state
      setCurrentUser(null)
      return true
    } catch (error) {
      console.error('Logout error:', error)
      return false
    }
  }

  const value = {
    currentUser,
    loading,
    logout,
    loginWithGoogle,
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
