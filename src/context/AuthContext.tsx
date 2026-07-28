import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  type User,
} from 'firebase/auth'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { auth, firebaseEnabled, googleProvider } from '../lib/firebase'
import {
  createUserProfile,
  ensureGoogleUserProfile,
  getUserProfile,
  isUsernameTaken,
  updateLastLogin,
} from '../lib/firestore'
import { getAuthErrorMessage } from '../lib/errors'
import { generateAvatarUrl } from '../lib/avatar'
import type { UserProfile } from '../types/user'

interface AuthContextValue {
  user: User | null
  profile: UserProfile | null
  loading: boolean
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>
  signUp: (username: string, email: string, password: string) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth || !firebaseEnabled) {
      setUser(null)
      setProfile(null)
      setLoading(false)
      return
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser)

      if (firebaseUser) {
        const userProfile = await getUserProfile(firebaseUser.uid)
        setProfile(userProfile)
      } else {
        setProfile(null)
      }

      setLoading(false)
    })

    return unsubscribe
  }, [])

  const login = useCallback(
    async (email: string, password: string, rememberMe: boolean) => {
      if (!auth || !firebaseEnabled) {
        throw new Error('Authentication is unavailable because Firebase is not configured.')
      }

      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence,
      )
      const credential = await signInWithEmailAndPassword(auth, email, password)
      await updateLastLogin(credential.user.uid)
      const userProfile = await getUserProfile(credential.user.uid)
      setProfile(userProfile)
    },
    [],
  )

  const signUp = useCallback(async (username: string, email: string, password: string) => {
    if (!auth || !firebaseEnabled) {
      throw new Error('Authentication is unavailable because Firebase is not configured.')
    }

    const taken = await isUsernameTaken(username)
    if (taken) {
      const err = new Error('This username is already taken.')
      ;(err as Error & { code: string }).code = 'auth/username-already-taken'
      throw err
    }

    const credential = await createUserWithEmailAndPassword(auth, email, password)
    const photoURL = generateAvatarUrl(username)

    await updateProfile(credential.user, { displayName: username, photoURL })
    await sendEmailVerification(credential.user)

    const userProfile = await createUserProfile(credential.user.uid, username, email)
    setProfile(userProfile)
  }, [])

  const loginWithGoogle = useCallback(async () => {
    if (!auth || !googleProvider || !firebaseEnabled) {
      throw new Error('Authentication is unavailable because Firebase is not configured.')
    }

    const result = await signInWithPopup(auth, googleProvider)
    const userProfile = await ensureGoogleUserProfile(
      result.user.uid,
      result.user.email ?? '',
      result.user.displayName,
    )
    setProfile(userProfile)
  }, [])

  const logout = useCallback(async () => {
    if (auth && firebaseEnabled) {
      await signOut(auth)
    }
    setProfile(null)
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    if (!auth || !firebaseEnabled) {
      throw new Error('Authentication is unavailable because Firebase is not configured.')
    }

    await sendPasswordResetEmail(auth, email)
  }, [])

  const value = useMemo(
    () => ({ user, profile, loading, login, signUp, loginWithGoogle, logout, resetPassword }),
    [user, profile, loading, login, signUp, loginWithGoogle, logout, resetPassword],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export { getAuthErrorMessage }
