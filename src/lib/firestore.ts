import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { UserProfile } from '../types/user'
import { generateAvatarUrl } from './avatar'
import { sanitizeInput } from './validation'

const USERS = 'users'

function assertDb() {
  if (!db) {
    throw new Error('Firestore is unavailable because Firebase is not configured.')
  }

  return db
}

export async function isUsernameTaken(username: string): Promise<boolean> {
  const usernameLower = sanitizeInput(username).toLowerCase()
  const q = query(collection(assertDb(), USERS), where('usernameLower', '==', usernameLower))
  const snapshot = await getDocs(q)
  return !snapshot.empty
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(assertDb(), USERS, uid))
  if (!snap.exists()) return null
  return snap.data() as UserProfile
}

export async function createUserProfile(
  uid: string,
  username: string,
  email: string,
): Promise<UserProfile> {
  const cleanUsername = sanitizeInput(username)
  const cleanEmail = sanitizeInput(email).toLowerCase()
  const photoURL = generateAvatarUrl(cleanUsername)

  const profile: Omit<UserProfile, 'createdAt' | 'lastLogin'> & {
    createdAt: ReturnType<typeof serverTimestamp>
    lastLogin: ReturnType<typeof serverTimestamp>
  } = {
    uid,
    username: cleanUsername,
    usernameLower: cleanUsername.toLowerCase(),
    email: cleanEmail,
    emailLower: cleanEmail,
    createdAt: serverTimestamp(),
    lastLogin: serverTimestamp(),
    photoURL,
    role: 'user',
  }

  await setDoc(doc(assertDb(), USERS, uid), profile)

  return {
    ...profile,
    createdAt: { toDate: () => new Date() } as Timestamp,
    lastLogin: { toDate: () => new Date() } as Timestamp,
  }
}

export async function updateLastLogin(uid: string): Promise<void> {
  await updateDoc(doc(assertDb(), USERS, uid), { lastLogin: serverTimestamp() })
}

export async function ensureGoogleUserProfile(
  uid: string,
  email: string,
  displayName?: string | null,
): Promise<UserProfile> {
  const existing = await getUserProfile(uid)
  if (existing) {
    await updateLastLogin(uid)
    return existing
  }

  const baseName = sanitizeInput(displayName ?? email.split('@')[0] ?? 'Player')
  let username = baseName.replace(/[^a-zA-Z0-9_]/g, '_').slice(0, 20)
  if (username.length < 3) username = `Player_${uid.slice(0, 6)}`

  let candidate = username
  let suffix = 1
  while (await isUsernameTaken(candidate)) {
    candidate = `${username.slice(0, 16)}_${suffix}`
    suffix += 1
  }

  return createUserProfile(uid, candidate, email)
}
