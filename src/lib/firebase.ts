import { initializeApp, type FirebaseOptions } from 'firebase/app'
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'
import firebaseConfigFromFile from '../firebase-config'

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || firebaseConfigFromFile.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || firebaseConfigFromFile.authDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || firebaseConfigFromFile.projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || firebaseConfigFromFile.storageBucket,
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || firebaseConfigFromFile.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || firebaseConfigFromFile.appId,
}

const requiredConfig = [
  firebaseConfig.apiKey,
  firebaseConfig.authDomain,
  firebaseConfig.projectId,
  firebaseConfig.storageBucket,
  firebaseConfig.messagingSenderId,
  firebaseConfig.appId,
] as const

const hasValidFirebaseConfig = requiredConfig.every((value) => {
  return typeof value === 'string' && value.trim() !== '' && !value.includes('your_')
})

if (!hasValidFirebaseConfig) {
  console.warn(
    'Firebase is not fully configured. Add your credentials to the .env file to enable authentication and database features.',
  )
}

let app: ReturnType<typeof initializeApp> | null = null
let authInstance: Auth | null = null
let firestoreInstance: Firestore | null = null
let googleProviderInstance: GoogleAuthProvider | null = null

if (hasValidFirebaseConfig) {
  try {
    app = initializeApp(firebaseConfig)
    authInstance = getAuth(app)
    firestoreInstance = getFirestore(app)
    googleProviderInstance = new GoogleAuthProvider()
  } catch {
    authInstance = null
    firestoreInstance = null
    googleProviderInstance = null
  }
}

export const firebaseEnabled = hasValidFirebaseConfig && Boolean(authInstance && firestoreInstance)
export const auth = authInstance
export const db = firestoreInstance
export const googleProvider = googleProviderInstance
